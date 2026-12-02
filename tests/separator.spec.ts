import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { expect } from "@playwright/test"

import { test } from "./consumer"

test("installs an editable Separator that follows the theme and exposes orientation", async ({
  consumer,
  page,
  request,
}) => {
  const item = await request.get(consumer.registryUrl + "separator.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    name: "separator",
    type: "registry:ui",
    files: expect.arrayContaining([expect.objectContaining({ target: "@ui/separator.tsx" })]),
  })
  const installed = await readFile(join(consumer.directory, "src/design/ui/separator.tsx"), "utf8")
  expect(installed).toContain("@ui-sdk/react/separator")

  await page.goto(new URL("/separator", consumer.url).href)
  const horizontal = page.getByRole("region", { name: "Horizontal" }).getByRole("separator")
  const vertical = page.getByRole("region", { name: "Vertical" }).getByRole("separator").first()

  await expect(horizontal).toHaveAttribute("aria-orientation", "horizontal")
  await expect(horizontal).toHaveCSS("height", "1px")
  const [lineWidth, parentWidth] = await horizontal.evaluate((line) => [
    line.getBoundingClientRect().width,
    line.parentElement!.getBoundingClientRect().width,
  ])
  expect(lineWidth).toBe(parentWidth)
  await expect(vertical).toHaveAttribute("aria-orientation", "vertical")
  await expect(vertical).toHaveCSS("width", "1px")
  await expect(vertical).toHaveCSS("height", "20px")

  const borderColor = () => page.locator("body").evaluate((body) => getComputedStyle(body).borderTopColor)
  const lightBorder = await borderColor()
  await expect(horizontal).toHaveCSS("background-color", lightBorder)
  await expect(vertical).toHaveCSS("background-color", lightBorder)

  await page.locator("html").evaluate((root) => root.classList.add("dark"))
  const darkBorder = await borderColor()
  expect(darkBorder).not.toBe(lightBorder)
  await expect(horizontal).toHaveCSS("background-color", darkBorder)
  await expect(vertical).toHaveCSS("background-color", darkBorder)

  await vertical.focus()
  await expect(vertical).not.toBeFocused()

  const decorative = page.getByRole("region", { name: "Decorative" })
  await expect(decorative.getByRole("separator")).toHaveCount(0)
  const line = decorative.locator("span[role=none]")
  await expect(line).not.toHaveAttribute("aria-orientation")
  await expect(line).toHaveCSS("width", "1px")
  await decorative.getByRole("link", { name: "shadcn/ui" }).focus()
  await page.keyboard.press("Tab")
  await expect(decorative.getByRole("link", { name: "UI SDK" })).toBeFocused()
})

test("the reference menu and list stay divided in both text directions and at mobile widths", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/separator", consumer.url).href)
  const menu = page.getByRole("region", { name: "Menu" })
  const list = page.getByRole("region", { name: "List" })

  for (const direction of ["ltr", "rtl"]) {
    await page.locator("html").evaluate((root, dir) => root.setAttribute("dir", dir), direction)

    for (const width of [1280, 390]) {
      await page.setViewportSize({ width, height: 800 })
      const menuLines = menu.getByRole("separator")
      await expect(menuLines).toHaveCount(width === 1280 ? 2 : 1)
      await expect(menuLines.first()).toHaveAttribute("aria-orientation", "vertical")
      await expect(menuLines.first()).toHaveCSS("width", "1px")

      const menuLine = (await menuLines.first().boundingBox())!
      const settings = (await menu.getByText("Settings", { exact: true }).boundingBox())!
      const account = (await menu.getByText("Account", { exact: true }).boundingBox())!
      const [first, second] = direction === "ltr" ? [settings, account] : [account, settings]
      expect(menuLine.x).toBeGreaterThan(first.x + first.width)
      expect(menuLine.x + menuLine.width).toBeLessThan(second.x)
      expect(menuLine.height).toBeGreaterThan(settings.height)

      const listLines = list.getByRole("separator")
      await expect(listLines).toHaveCount(2)
      await expect(listLines.first()).toHaveCSS("height", "1px")
      const listLine = (await listLines.first().boundingBox())!
      const firstRow = (await list.locator("dl").first().boundingBox())!
      const secondRow = (await list.locator("dl").nth(1).boundingBox())!
      expect(listLine.width).toBe(firstRow.width)
      expect(listLine.y).toBeGreaterThan(firstRow.y + firstRow.height)
      expect(listLine.y + listLine.height).toBeLessThan(secondRow.y)

      const term = (await list.getByText("Item 1", { exact: true }).boundingBox())!
      const value = (await list.getByText("Value 1", { exact: true }).boundingBox())!
      expect(Math.sign(value.x - term.x)).toBe(direction === "ltr" ? 1 : -1)
    }
  }
})
