import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { expect } from "@playwright/test"
import { test } from "./consumer"

test("installs editable Select source into the configured UI directory", async ({ consumer, request }) => {
  const response = await request.get(consumer.registryUrl + "select.json")
  expect(response.ok()).toBe(true)
  expect((await response.json()).files).toEqual(expect.arrayContaining([
    expect.objectContaining({ target: "@ui/select.tsx" }),
  ]))
  const source = await readFile(join(consumer.directory, "src/design/ui/select.tsx"), "utf8")
  expect(source).toContain('from "@ui-sdk/react/select"')
})

test("opens grouped options with the keyboard, moves by typeahead, and restores trigger focus", async ({ consumer, page }) => {
  await page.goto(new URL("/select", consumer.url).href)
  const trigger = page.getByRole("region", { name: "Groups" }).getByRole("combobox")
  await expect(trigger).toHaveText("Select a fruit")
  await trigger.press("ArrowDown")
  const list = page.getByRole("listbox")
  const fruits = list.getByRole("group", { name: "Fruits" })
  const vegetables = list.getByRole("group", { name: "Vegetables" })
  await expect(fruits.getByRole("option", { name: "Apple" })).toBeFocused()
  await page.keyboard.press("s")
  const spinach = vegetables.getByRole("option", { name: "Spinach" })
  await expect(spinach).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(list).toBeHidden()
  await expect(trigger).toBeFocused()
  await expect(trigger).toHaveText("Spinach")
})

test("supports the published nullable option as a choice and a placeholder", async ({ consumer, page }) => {
  await page.goto(new URL("/select", consumer.url).href)
  const trigger = page.getByRole("region", { name: "Demo" }).getByRole("combobox")
  await expect(trigger).toHaveText("Select a fruit")
  await trigger.click()
  await page.getByRole("option", { name: "Pineapple" }).click()
  await expect(trigger).toHaveText("Pineapple")
  await trigger.click()
  await page.getByRole("option", { name: "Select a fruit" }).click()
  await expect(trigger).toHaveText("Select a fruit")
  await expect(trigger).toBeFocused()
})

for (const dir of ["ltr", "rtl"] as const) {
  test(`scrolls long lists with pointer scroll triggers and the keyboard in ${dir}`, async ({ consumer, page }) => {
    await page.setViewportSize({ width: 1000, height: 540 })
    await page.goto(new URL("/select", consumer.url).href)
    await page.locator("html").evaluate((element, direction) => { element.dir = direction }, dir)
    const trigger = page.getByRole("region", { name: "Scrollable" }).getByRole("combobox")
    await trigger.press("Enter")
    const list = page.getByRole("listbox")
    const scrollPosition = () => list.evaluate((element) => element.scrollTop)
    const down = page.locator('[data-slot="select-scroll-down-button"]')
    const up = page.locator('[data-slot="select-scroll-up-button"]')
    await expect(down).toBeVisible()
    await expect(up).toBeHidden()
    await down.hover()
    await expect.poll(scrollPosition).toBeGreaterThan(42)
    await up.hover()
    await expect.poll(scrollPosition).toBe(0)

    await page.keyboard.press("End")
    await expect(list.getByRole("option", { name: "Chile Standard Time" })).toBeFocused()
    await expect.poll(scrollPosition).toBeGreaterThan(0)
    await page.keyboard.press("Enter")
    await expect(trigger).toBeFocused()
    await expect(trigger).toHaveText("Chile Standard Time")
  })

  test(`switches between selected-item alignment and bottom placement in ${dir}`, async ({ consumer, page }) => {
    await page.goto(new URL("/select", consumer.url).href)
    await page.locator("html").evaluate((element, direction) => { element.dir = direction }, dir)
    const example = page.getByRole("region", { name: "Align Item With Trigger" })
    const trigger = example.getByRole("combobox")
    const toggle = example.getByRole("switch", { name: "Align Item" })
    await expect(toggle).toBeChecked()
    await expect(trigger).toHaveText("Banana")
    await trigger.press("Enter")
    const selected = page.getByRole("option", { name: "Banana", selected: true })
    await expect(selected).toBeVisible()
    await expect.poll(async () => {
      const anchor = await trigger.boundingBox()
      const item = await selected.boundingBox()
      if (!anchor || !item) return Infinity
      return Math.abs(item.y + item.height / 2 - (anchor.y + anchor.height / 2))
    }).toBeLessThan(2)

    await page.keyboard.press("Escape")
    await expect(trigger).toBeFocused()
    await toggle.click()
    await expect(toggle).not.toBeChecked()
    await trigger.press("Enter")
    const popup = page.locator('[data-slot="select-content"]')
    await expect(popup).toHaveAttribute("data-side", "bottom")
    await expect.poll(async () => {
      const anchor = await trigger.boundingBox()
      const content = await popup.boundingBox()
      if (!anchor || !content) return Infinity
      return Math.abs(content.y - anchor.y - anchor.height - 4)
    }).toBeLessThan(2)
  })

  test(`places the popup at inline start and skips a disabled option in ${dir}`, async ({ consumer, page }) => {
    await page.goto(new URL("/select", consumer.url).href)
    const example = page.getByRole("region", { name: dir.toUpperCase() + " placement" })
    const trigger = example.getByRole("combobox", { name: "Plan" })
    await expect(trigger).toHaveAttribute("aria-invalid", "true")
    await expect(trigger).toHaveCSS("height", "32px")
    const invalidBorder = await trigger.evaluate((element) => getComputedStyle(element).borderTopColor)
    await expect(trigger).toHaveCSS("box-shadow", /0px 0px 0px 3px/)

    await trigger.press("Enter")
    const list = page.getByRole("listbox")
    const options = list.getByRole("group", { name: "Plans" })
    const unavailable = options.getByRole("option", { name: "Team" })
    await expect(unavailable).toHaveAttribute("aria-disabled", "true")
    const popup = page.locator('[data-slot="select-content"]')
    await expect(popup).toHaveAttribute("data-side", dir === "rtl" ? "right" : "left")
    await expect.poll(async () => {
      const anchor = await trigger.boundingBox()
      const content = await popup.boundingBox()
      if (!anchor || !content) return Infinity
      const gap = dir === "rtl" ? content.x - anchor.x - anchor.width : anchor.x - content.x - content.width
      return Math.round(gap)
    }).toBe(12)

    await expect(options.getByRole("option", { name: "Basic" })).toBeFocused()
    await page.keyboard.press("ArrowDown")
    await expect(options.getByRole("option", { name: "Business" })).toBeFocused()
    await page.keyboard.press("Enter")
    await expect(trigger).toHaveText("Business")
    await expect(trigger).toBeFocused()
    await expect(trigger).not.toHaveAttribute("aria-invalid", "true")
    await expect(trigger).not.toHaveCSS("border-top-color", invalidBorder)
    await trigger.press("Enter")
    await expect(page.getByRole("option", { name: "Business", selected: true })).toBeVisible()
  })
}

test("keeps the controlled RTL selection when the example changes language", async ({ consumer, page }) => {
  await page.goto(new URL("/select", consumer.url).href)
  const example = page.getByRole("region", { name: "RTL", exact: true })
  const trigger = example.getByRole("combobox").filter({ hasText: "اختر فاكهة" })
  await expect(trigger).toHaveAttribute("dir", "rtl")
  await trigger.press("Enter")
  const popup = page.locator('[data-slot="select-content"]')
  await expect(popup).toHaveAttribute("dir", "rtl")
  await page.getByRole("option", { name: "موز", exact: true }).click()
  const value = example.locator('[data-slot="select-value"]')
  await expect(value).toHaveText("موز")
  await example.getByRole("combobox", { name: "Language" }).selectOption("en")
  await expect(value).toHaveText("Banana")
})

test("renders the disabled trigger and invalid field Reference Variant examples", async ({ consumer, page }) => {
  await page.goto(new URL("/select", consumer.url).href)
  await expect(page.getByRole("region", { name: "Disabled" }).getByRole("combobox")).toBeDisabled()
  const invalid = page.getByRole("region", { name: "Invalid", exact: true })
  await expect(invalid.getByRole("combobox")).toHaveAttribute("aria-invalid", "true")
  await expect(invalid.getByText("Please select a fruit.")).toBeVisible()
})
