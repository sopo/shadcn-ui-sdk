import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { expect } from "@playwright/test"

import { test } from "./consumer"

test("installs Toggle Group at the configured UI alias with its Toggle dependency", async ({
  consumer,
  page,
  request,
}) => {
  const item = await request.get(consumer.registryUrl + "toggle-group.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    name: "toggle-group",
    type: "registry:ui",
    registryDependencies: ["@ui-sdk/toggle"],
    files: expect.arrayContaining([expect.objectContaining({ target: "@ui/toggle-group.tsx" })]),
  })
  const installed = await readFile(join(consumer.directory, "src/design/ui/toggle-group.tsx"), "utf8")
  expect(installed).toContain("@ui-sdk/react/toggle")
  expect(installed).toContain("@/design/ui/toggle")

  await page.goto(new URL("/toggle-group", consumer.url).href)
  const usage = page.getByRole("region", { name: "Toggle Group usage" })
  const a = usage.getByRole("button", { name: "A", exact: true })
  const b = usage.getByRole("button", { name: "B", exact: true })
  await a.click()
  await expect(a).toHaveAttribute("aria-pressed", "true")
  await b.click()
  await expect(a).toHaveAttribute("aria-pressed", "false")
  await expect(b).toHaveAttribute("aria-pressed", "true")
  await b.press("Space")
  await expect(b).toHaveAttribute("aria-pressed", "false")
})

test("uses Vega spacing and inherits group styles with item overrides", async ({ consumer, page }) => {
  await page.goto(new URL("/toggle-group", consumer.url).href)
  const spacing = page.getByRole("region", { name: "Group styles" })
  const connected = spacing.getByRole("group", { name: "Connected" })
  const first = connected.getByRole("button", { name: "First" })
  const middle = connected.getByRole("button", { name: "Middle" })
  const last = connected.getByRole("button", { name: "Last" })
  const spaced = spacing.getByRole("group", { name: "Spaced" })

  await expect(spaced).toHaveCSS("column-gap", "8px")
  await expect(connected).toHaveCSS("column-gap", "0px")
  await expect(first).toHaveCSS("height", "32px")
  await expect(first).toHaveCSS("border-inline-start-width", "1px")
  await expect(middle).toHaveCSS("border-inline-start-width", "0px")
  await expect(last).toHaveCSS("border-top-width", "0px")
  await expect(last).toHaveCSS("height", "40px")
})

test("uses array values for controlled selection and supports multiple selection", async ({ consumer, page }) => {
  await page.goto(new URL("/toggle-group", consumer.url).href)
  const custom = page.getByRole("region", { name: "Custom" })
  const normal = custom.getByRole("button", { name: "Normal" })
  const boldWeight = custom.getByRole("button", { name: "Bold" })

  await expect(normal).toHaveAttribute("aria-pressed", "true")
  await boldWeight.click()
  await expect(normal).toHaveAttribute("aria-pressed", "false")
  await expect(boldWeight).toHaveAttribute("aria-pressed", "true")
  await expect(custom.getByText("font-bold", { exact: true })).toBeVisible()
  await boldWeight.click()
  await expect(boldWeight).toHaveAttribute("aria-pressed", "false")

  const demo = page.getByRole("region", { name: "Toggle Group demo" })
  const bold = demo.getByRole("button", { name: "Toggle bold" })
  const italic = demo.getByRole("button", { name: "Toggle italic" })
  await bold.click()
  await italic.click()
  await expect(demo.getByRole("button", { pressed: true })).toHaveCount(2)
  await bold.click()
  await expect(bold).toHaveAttribute("aria-pressed", "false")
  await expect(italic).toHaveAttribute("aria-pressed", "true")
})

test("moves vertical focus without pressing the disabled item or changing selection", async ({ consumer, page }) => {
  await page.goto(new URL("/toggle-group", consumer.url).href)
  const group = page.getByRole("group", { name: "Publication status" })
  const draft = group.getByRole("button", { name: "Draft" })
  const review = group.getByRole("button", { name: "In review" })
  const published = group.getByRole("button", { name: "Published" })

  await expect(group).toHaveCSS("flex-direction", "column")
  await expect(review).toBeDisabled()
  await expect(draft).toHaveCSS("border-top-width", "1px")
  await expect(review).toHaveCSS("border-top-width", "0px")
  await draft.press("ArrowDown")
  await expect(review).toBeFocused()
  await review.press("Enter")
  await expect(review).toHaveAttribute("aria-pressed", "false")
  await expect(draft).toHaveAttribute("aria-pressed", "true")
  await review.press("ArrowDown")
  await expect(published).toBeFocused()
  await expect(published).toHaveAttribute("aria-pressed", "false")
  await published.press("ArrowDown")
  await expect(published).toBeFocused()
  await expect(draft).toHaveAttribute("aria-pressed", "true")
  await published.press("Enter")
  await expect(published).toHaveAttribute("aria-pressed", "true")
  await expect(draft).toHaveAttribute("aria-pressed", "false")
})

test("follows the visual arrow direction in the reference RTL example", async ({ consumer, page }) => {
  await page.goto(new URL("/toggle-group", consumer.url).href)
  const rtl = page.getByRole("region", { name: "RTL" })
  const list = rtl.getByRole("button", { name: "قائمة" })
  const grid = rtl.getByRole("button", { name: "شبكة" })

  await expect(list).toHaveCSS("direction", "rtl")
  await expect(list).toHaveAttribute("aria-pressed", "true")
  await list.press("ArrowLeft")
  await expect(grid).toBeFocused()
  await expect(grid).toHaveAttribute("aria-pressed", "false")
  await expect(list).toHaveAttribute("aria-pressed", "true")
  await grid.press("Space")
  await expect(grid).toHaveAttribute("aria-pressed", "true")
  await expect(list).toHaveAttribute("aria-pressed", "false")
  await grid.press("ArrowRight")
  await expect(list).toBeFocused()
})
