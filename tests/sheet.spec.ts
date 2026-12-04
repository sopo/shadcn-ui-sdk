import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { expect } from "@playwright/test"

import { test } from "./consumer"

test("the installed Sheet names the panel, contains focus, and restores focus after dismissal", async ({ consumer, page, request }) => {
  const item = await request.get(consumer.registryUrl + "sheet.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    name: "sheet",
    registryDependencies: ["button"],
    files: expect.arrayContaining([expect.objectContaining({ target: "@ui/sheet.tsx" })]),
  })
  const source = await readFile(join(consumer.directory, "src/design/ui/sheet.tsx"), "utf8")
  expect(source).toContain("@ui-sdk/react/dialog")

  await page.goto(new URL("/sheet", consumer.url).href)
  const trigger = page.getByRole("region", { name: "Sheet preview" }).getByRole("button", { name: "Open", exact: true })
  const sheet = page.getByRole("dialog", { name: "Edit profile" })
  const name = sheet.getByRole("textbox", { name: "Name", exact: true })
  const close = sheet.getByRole("button", { name: "Close", exact: true }).last()

  await trigger.press("Enter")
  await expect(sheet).toHaveAccessibleDescription("Make changes to your profile here. Click save when you're done.")
  await expect(name).toBeFocused()
  await page.keyboard.press("Shift+Tab")
  await expect(close).toBeFocused()
  await page.keyboard.press("Tab")
  await expect(name).toBeFocused()

  await page.keyboard.press("Escape")
  await expect(sheet).toBeHidden()
  await expect(trigger).toBeFocused()

  await trigger.click()
  await expect(sheet).toBeVisible()
  await page.mouse.click(5, 5)
  await expect(sheet).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("the installed Sheet aligns with each requested viewport edge", async ({ consumer, page }) => {
  await page.setViewportSize({ width: 800, height: 600 })
  await page.goto(new URL("/sheet", consumer.url).href)
  const sides = page.getByRole("region", { name: "Side" })
  const sheet = page.getByRole("dialog", { name: "Edit profile" })

  for (const side of ["top", "right", "bottom", "left"] as const) {
    const trigger = sides.getByRole("button", { name: side, exact: true })
    await trigger.click({ timeout: 5_000 })
    await expect(sheet).toBeVisible()
    await expect.poll(() => sheet.evaluate((element, edge) => {
      const box = element.getBoundingClientRect()
      const viewportEdge = { top: 0, right: window.innerWidth, bottom: window.innerHeight, left: 0 }
      return box[edge] - viewportEdge[edge]
    }, side)).toBeCloseTo(0, 0)
    await sheet.getByRole("button", { name: "Cancel" }).click()
    await expect(sheet).toBeHidden()
    await expect(trigger).toBeFocused()
  }
})

test("the installed Sheet can hide the icon close button and still dismiss outside", async ({ consumer, page }) => {
  await page.goto(new URL("/sheet", consumer.url).href)
  const trigger = page.getByRole("button", { name: "Open Sheet", exact: true })
  const sheet = page.getByRole("dialog", { name: "No Close Button" })

  await trigger.click({ timeout: 5_000 })
  await expect(sheet).toBeVisible()
  await expect(sheet.getByRole("button")).toHaveCount(0)
  await page.mouse.click(5, 5)
  await expect(sheet).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("the reference Sheet RTL example switches placement and content direction", async ({ consumer, page }) => {
  await page.setViewportSize({ width: 800, height: 600 })
  await page.goto(new URL("/sheet", consumer.url).href)
  const rtl = page.getByRole("region", { name: "RTL" })
  const trigger = rtl.getByRole("button", { name: "فتح", exact: true })
  const sheet = page.getByRole("dialog", { name: "تعديل الملف الشخصي" })

  await trigger.press("Enter", { timeout: 5_000 })
  await expect(sheet).toHaveCSS("direction", "rtl")
  await expect.poll(() => sheet.evaluate((element) => element.getBoundingClientRect().left)).toBeCloseTo(0, 0)
  await expect(sheet.getByRole("textbox", { name: "الاسم", exact: true })).toBeFocused()
  await sheet.getByRole("button", { name: "إغلاق", exact: true }).click()
  await expect(trigger).toBeFocused()

  await rtl.getByRole("combobox", { name: "Language" }).selectOption("en")
  const englishTrigger = rtl.getByRole("button", { name: "Open", exact: true })
  const englishSheet = page.getByRole("dialog", { name: "Edit profile" })
  await englishTrigger.press("Enter")
  await expect(englishSheet).toHaveCSS("direction", "ltr")
  await expect.poll(() => englishSheet.evaluate((element) =>
    element.getBoundingClientRect().right - window.innerWidth,
  )).toBeCloseTo(0, 0)
})
