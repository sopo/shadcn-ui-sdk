import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { expect } from "@playwright/test"
import { test } from "./consumer"

test("installs editable Tabs and activates the matching panel with the keyboard", async ({ consumer, page, request }) => {
  const response = await request.get(consumer.registryUrl + "tabs.json")
  expect(response.ok()).toBe(true)
  const item = await response.json()
  expect(item).toMatchObject({
    name: "tabs",
    type: "registry:ui",
    dependencies: expect.arrayContaining(["@ui-sdk/react@0.1.0-beta.17", "@ui-sdk/core@0.1.0-beta.17"]),
    files: expect.arrayContaining([expect.objectContaining({ target: "@ui/tabs.tsx" })]),
  })
  const source = await readFile(join(consumer.directory, "src/design/ui/tabs.tsx"), "utf8")
  expect(source).toContain("@ui-sdk/react/tabs")

  await page.goto(new URL("/tabs", consumer.url).href)
  const demo = page.getByRole("region", { name: "Tabs demo" })
  const overview = demo.getByRole("tab", { name: "Overview" })
  const analytics = demo.getByRole("tab", { name: "Analytics" })

  await expect(overview).toHaveAttribute("aria-selected", "true")
  await expect(demo.getByRole("tabpanel", { name: "Overview" })).toBeVisible()
  await page.keyboard.press("Tab")
  await expect(overview).toBeFocused()
  await page.keyboard.press("ArrowRight")
  await expect(analytics).toBeFocused()
  await expect(overview).toHaveAttribute("aria-selected", "true")
  await page.keyboard.press("Enter")
  await expect(analytics).toBeFocused()
  await expect(analytics).toHaveAttribute("aria-selected", "true")
  await expect(analytics).toHaveAttribute("data-slot", "tabs-trigger")
  await expect(analytics).toHaveAttribute("data-active", "")
  await expect(overview).not.toHaveAttribute("data-active")

  const panel = demo.getByRole("tabpanel", { name: "Analytics" })
  await expect(panel).toBeVisible()
  await expect(panel).toHaveAttribute("data-slot", "tabs-content")
  await expect(analytics).toHaveAttribute("aria-controls", await panel.getAttribute("id") ?? "")
  await expect(panel).toHaveAttribute("aria-labelledby", await analytics.getAttribute("id") ?? "")
  await expect(demo.getByRole("tabpanel", { name: "Overview" })).toBeHidden()
  await page.keyboard.press("Tab")
  await expect(panel).toBeFocused()
})

test("controlled Tabs follow keyboard selection and changes from the consumer", async ({ consumer, page }) => {
  await page.goto(new URL("/tabs", consumer.url).href)
  const example = page.getByRole("region", { name: "Controlled", exact: true })
  const details = example.getByRole("tab", { name: "Details" })
  const activity = example.getByRole("tab", { name: "Activity" })

  await expect(activity).toHaveAttribute("aria-selected", "true")
  await expect(example.getByRole("tabpanel", { name: "Activity" })).toBeVisible()
  await activity.press("ArrowLeft")
  await expect(details).toBeFocused()
  await expect(details).toHaveAttribute("aria-selected", "true")
  const panel = example.getByRole("tabpanel", { name: "Details" })
  await expect(details).toHaveAttribute("aria-controls", await panel.getAttribute("id") ?? "")
  await expect(panel).toHaveAttribute("aria-labelledby", await details.getAttribute("id") ?? "")

  const openActivity = example.getByRole("button", { name: "Show activity" })
  await openActivity.click()
  await expect(openActivity).toBeFocused()
  await expect(activity).toHaveAttribute("aria-selected", "true")
  await expect(example.getByRole("tabpanel", { name: "Activity" })).toBeVisible()
  await expect(panel).toBeHidden()
})

for (const { arrow, exit, focusedTab, returnKey } of [
  { arrow: "ArrowRight", exit: "Tab", focusedTab: "نظرة عامة", returnKey: "Shift+Tab" },
  { arrow: "ArrowLeft", exit: "Shift+Tab", focusedTab: "التقارير", returnKey: "Tab" },
]) {
  test(`${exit} leaves a manual tab list after moving focus with an arrow key`, async ({ consumer, page }) => {
    await page.goto(new URL("/tabs", consumer.url).href)
    const example = page.getByRole("region", { name: "RTL", exact: true })
    const selected = example.getByRole("tab", { name: "التحليلات" })
    const panel = example.getByRole("tabpanel", { name: "التحليلات" })

    await selected.click()
    await page.keyboard.press(arrow)
    await expect(example.getByRole("tab", { name: focusedTab })).toBeFocused()
    await expect(selected).toHaveAttribute("aria-selected", "true")

    await page.keyboard.press(exit)
    await expect(exit === "Tab" ? panel : example.getByRole("combobox", { name: "Language" })).toBeFocused()
    await page.keyboard.press(returnKey)
    await expect(selected).toBeFocused()
    await expect(panel).toBeVisible()
  })
}

test("Line, Vertical, Disabled, and Icons retain their published composition", async ({ consumer, page }) => {
  await page.goto(new URL("/tabs", consumer.url).href)

  const line = page.getByRole("region", { name: "Line", exact: true })
  const overview = line.getByRole("tab", { name: "Overview" })
  const reports = line.getByRole("tab", { name: "Reports" })
  const indicatorOpacity = (tab: typeof overview) => tab.evaluate((element) =>
    getComputedStyle(element, "::after").opacity,
  )
  await expect(line.getByRole("tablist")).toHaveAttribute("data-variant", "line")
  await expect.poll(() => indicatorOpacity(overview)).toBe("1")
  await expect.poll(() => indicatorOpacity(reports)).toBe("0")
  await overview.press("End")
  await expect(reports).toBeFocused()
  await page.keyboard.press("Space")
  await expect.poll(() => indicatorOpacity(reports)).toBe("1")
  await expect.poll(() => indicatorOpacity(overview)).toBe("0")

  const vertical = page.getByRole("region", { name: "Vertical", exact: true })
  const account = vertical.getByRole("tab", { name: "Account" })
  const password = vertical.getByRole("tab", { name: "Password" })
  await expect(vertical.getByRole("tablist")).toHaveAttribute("aria-orientation", "vertical")
  await expect(vertical.getByRole("tablist")).toHaveCSS("flex-direction", "column")
  await account.press("ArrowRight")
  await expect(account).toBeFocused()
  await account.press("ArrowDown")
  await expect(password).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(password).toHaveAttribute("aria-selected", "true")

  const disabled = page.getByRole("region", { name: "Disabled", exact: true })
  const home = disabled.getByRole("tab", { name: "Home" })
  const unavailable = disabled.getByRole("tab", { name: "Disabled" })
  await expect(unavailable).toBeDisabled()
  await unavailable.dispatchEvent("click")
  await expect(unavailable).toHaveAttribute("aria-selected", "false")
  await expect(home).toHaveAttribute("aria-selected", "true")

  const icons = page.getByRole("region", { name: "Icons", exact: true })
  const code = icons.getByRole("tab", { name: "Code", exact: true })
  await expect(code.locator("svg")).toHaveCSS("width", "16px")
  await code.click()
  await expect(code).toHaveAttribute("aria-selected", "true")
})

test("horizontal arrows follow the translated tab list direction", async ({ consumer, page }) => {
  await page.goto(new URL("/tabs", consumer.url).href)
  const example = page.getByRole("region", { name: "RTL", exact: true })
  const overview = example.getByRole("tab", { name: "نظرة عامة" })
  const analytics = example.getByRole("tab", { name: "التحليلات" })

  await expect(example.getByRole("tablist")).toHaveCSS("direction", "rtl")
  await overview.press("ArrowLeft")
  await expect(analytics).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(example.getByRole("tabpanel", { name: "التحليلات" })).toBeVisible()

  await example.getByRole("combobox", { name: "Language" }).selectOption("en")
  await expect(example.getByRole("tablist")).toHaveCSS("direction", "ltr")
  await example.getByRole("tab", { name: "Overview" }).press("ArrowRight")
  const englishAnalytics = example.getByRole("tab", { name: "Analytics" })
  await expect(englishAnalytics).toBeFocused()
  await englishAnalytics.press("ArrowRight")
  await expect(example.getByRole("tab", { name: "Reports" })).toBeFocused()
})
