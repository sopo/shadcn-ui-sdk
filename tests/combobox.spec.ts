import { expect } from "@playwright/test"

import { test } from "./consumer"

test("the registry serves Combobox for the consumer's configured UI directory", async ({ consumer, request }) => {
  const item = await request.get(consumer.registryUrl + "combobox.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    name: "combobox",
    registryDependencies: ["button", "input-group"],
    files: expect.arrayContaining([expect.objectContaining({
      target: "@ui/combobox.tsx",
      content: expect.stringContaining("@ui-sdk/react/combobox"),
    })]),
  })
})

test("the installed reference combobox filters options and selects with the keyboard", async ({ consumer, page }) => {
  await page.goto(new URL("/combobox", consumer.url).href)
  const input = page.getByRole("region", { name: "Basic" }).getByRole("combobox", { name: "Select a framework" })
  await expect(input).toBeVisible()
  await input.fill("vel")
  const inputGroup = page.getByRole("region", { name: "Basic" }).locator('[data-slot="input-group"]')
  await expect(inputGroup).toHaveCSS("border-top-color", await inputGroup.evaluate((element) =>
    getComputedStyle(element).getPropertyValue("--ring").trim(),
  ))
  const list = page.getByRole("listbox")
  await expect(list.getByRole("option")).toHaveText(["SvelteKit"])
  await input.press("ArrowDown")
  await input.press("Enter")
  await expect(input).toHaveValue("SvelteKit")
  await expect(input).toBeFocused()
  await expect(list).toBeHidden()
})

test("auto-highlight accepts the first match and the clear button restores the empty input", async ({ consumer, page }) => {
  await page.goto(new URL("/combobox", consumer.url).href)
  const auto = page.getByRole("region", { name: "Auto Highlight" }).getByRole("combobox")
  await expect(auto).toBeVisible()
  await auto.fill("astro")
  const option = page.getByRole("option", { name: "Astro" })
  await expect(option).toHaveAttribute("data-highlighted", "")
  await auto.press("Enter")
  await expect(auto).toHaveValue("Astro")

  const clear = page.getByRole("region", { name: "Clear Button" })
  const input = clear.getByRole("combobox")
  await expect(input).toHaveValue("Next.js")
  await clear.getByRole("button", { name: "Clear selection" }).click()
  await expect(input).toHaveValue("")
  await expect(input).toBeFocused()
})

test("disabled and invalid reference inputs expose their states and Vega styles", async ({ consumer, page }) => {
  await page.goto(new URL("/combobox", consumer.url).href)
  const disabled = page.getByRole("region", { name: "Disabled", exact: true }).getByRole("combobox")
  await expect(disabled).toBeDisabled()
  await expect(disabled).toHaveCSS("opacity", "0.5")
  const invalid = page.getByRole("region", { name: "Invalid", exact: true })
  await expect(invalid.getByRole("combobox")).toHaveAttribute("aria-invalid", "true")
  const inputGroup = invalid.locator('[data-slot="input-group"]')
  await expect(inputGroup).toHaveCSS("border-top-color", await inputGroup.evaluate((element) =>
    getComputedStyle(element).getPropertyValue("--destructive").trim(),
  ))
})

test("the reference collection filters groups and selects the remaining item", async ({ consumer, page }) => {
  await page.goto(new URL("/combobox", consumer.url).href)
  const input = page.getByRole("region", { name: "Groups" }).getByRole("combobox")
  await expect(input).toBeVisible()
  await input.press("ArrowDown")
  const list = page.getByRole("listbox")
  await expect(list.getByRole("group", { name: "Europe" })).toBeVisible()
  await expect(list.getByRole("option")).toHaveCount(18)
  await input.fill("Tokyo")
  await expect(list.getByRole("group", { name: "Europe" })).toHaveCount(0)
  await expect(list.getByRole("group", { name: "Asia/Pacific" }).getByRole("option")).toHaveText(["(GMT+9) Tokyo"])
  await list.getByRole("option").click()
  await expect(input).toHaveValue("(GMT+9) Tokyo")
  await input.fill("missing")
  await expect(page.getByText("No timezones found.", { exact: true })).toBeVisible()
})

test("the reference custom items filter and display their object label", async ({ consumer, page }) => {
  await page.goto(new URL("/combobox", consumer.url).href)
  const input = page.getByRole("region", { name: "Custom Items" }).getByRole("combobox")
  await expect(input).toBeVisible()
  await input.fill("zealand")
  const option = page.getByRole("option", { name: /New Zealand/ })
  await expect(option.getByText("Oceania (nz)")).toBeVisible()
  await option.click()
  await expect(input).toHaveValue("New Zealand")
})

test("the published chips support multiple choices and pointer and keyboard removal", async ({ consumer, page }) => {
  await page.goto(new URL("/combobox", consumer.url).href)
  const multiple = page.getByRole("region", { name: "Multiple", exact: true })
  const input = multiple.getByRole("combobox")
  await expect(input).toBeVisible()
  await expect(multiple.getByRole("button", { name: "Remove Next.js" })).toBeVisible()

  await input.fill("astro")
  const list = page.getByRole("listbox")
  await expect(list).toHaveAttribute("aria-multiselectable", "true")
  await input.press("Enter")
  await expect(multiple.getByRole("button", { name: "Remove Astro" })).toBeVisible()
  const chipsBox = await multiple.locator('[data-slot="combobox-chips"]').boundingBox()
  expect(chipsBox).not.toBeNull()
  await expect.poll(async () =>
    (await page.locator('[data-slot="combobox-content"]').boundingBox())?.width ?? 0,
  ).toBeCloseTo(chipsBox!.width, 0)

  await multiple.getByRole("button", { name: "Remove Next.js" }).click()
  await expect(multiple.getByRole("button", { name: "Remove Next.js" })).toHaveCount(0)
  await input.press("Backspace")
  await expect(multiple.getByRole("button", { name: "Remove Astro" })).toHaveCount(0)
  await expect(input).toBeFocused()
})

test("the reference trigger anchors its popup and focuses its search input", async ({ consumer, page }) => {
  await page.goto(new URL("/combobox", consumer.url).href)
  const popup = page.getByRole("region", { name: "Popup", exact: true })
  const trigger = popup.getByRole("button", { name: "Select country" })
  await expect(trigger).toBeVisible()
  await trigger.press("Enter")

  const input = page.getByRole("combobox", { name: "Search", exact: true })
  await expect(input).toBeFocused()
  await expect(input).toHaveValue("")
  const triggerBox = await trigger.boundingBox()
  expect(triggerBox).not.toBeNull()
  await expect.poll(async () =>
    (await page.locator('[data-slot="combobox-content"]').boundingBox())?.x ?? 0,
  ).toBeCloseTo(triggerBox!.x, 0)
  await input.fill("japan")
  await page.getByRole("option", { name: "Japan", exact: true }).click()
  await expect(input).toBeHidden()
  const selected = popup.getByRole("button", { name: "Japan", exact: true })
  await expect(selected).toBeFocused()

  await selected.press("Enter")
  await expect(input).toBeFocused()
  await expect(input).toHaveValue("")
  await input.press("Escape")
  await expect(selected).toBeFocused()
})

test("object labels drive filtering and equal form strings preserve distinct keyboard options", async ({ consumer, page }) => {
  await page.goto(new URL("/combobox", consumer.url).href)
  const form = page.getByRole("form", { name: "City selection" })
  const input = form.getByRole("combobox", { name: "City" })
  await input.fill("twin")
  const options = page.getByRole("listbox").getByRole("option")
  await expect(options).toHaveText(["Twin City (Hill)", "Twin City (Lake)"])
  await input.press("ArrowDown")
  await expect(options.first()).toHaveAttribute("data-highlighted", "")
  await input.press("ArrowDown")
  await expect(options.last()).toHaveAttribute("data-highlighted", "")
  await input.press("Enter")
  await expect(input).toHaveValue("Twin City")
  expect(await form.evaluate((element) => new FormData(element as HTMLFormElement).getAll("city"))).toEqual(["north"])

  await input.press("ArrowDown")
  await expect(options.last()).toHaveAttribute("aria-selected", "true")
  await expect(options.first()).toHaveAttribute("aria-selected", "false")
})

test("chips inside React wrappers remove their own selected values by pointer and keyboard", async ({ consumer, page }) => {
  await page.goto(new URL("/combobox", consumer.url).href)
  const chips = page.getByRole("region", { name: "Wrapped chips" })
  const input = chips.getByRole("combobox")

  const removeNext = chips.getByRole("button", { name: "Remove Next.js" })
  await expect(removeNext).toBeVisible()
  await removeNext.click()
  await expect(chips.getByRole("group", { name: "Next.js" })).toHaveCount(0)
  await expect(input).toBeFocused()
  await input.press("ArrowLeft")
  const astro = chips.getByRole("group", { name: "Astro" })
  await expect(astro).toBeFocused()
  await astro.press("Delete")
  await expect(astro).toHaveCount(0)

  await chips.getByRole("button", { name: "Remove SvelteKit" }).click()
  await expect(chips.getByRole("button", { name: /^Remove / })).toHaveCount(0)
  await expect(input).toBeFocused()
})

test("a separate trigger opens the list at its visible input group", async ({ consumer, page }) => {
  await page.goto(new URL("/combobox", consumer.url).href)
  const example = page.getByRole("region", { name: "Separate trigger" })
  const trigger = example.getByRole("button", { name: "Show frameworks" })
  const inputGroup = example.locator('[data-slot="input-group"]')
  await expect(example.getByRole("combobox", { name: "Search frameworks" })).toBeVisible()
  const groupBox = await inputGroup.boundingBox()
  expect(groupBox).not.toBeNull()

  await trigger.press("Enter")
  await expect(page.getByRole("option", { name: "Next.js" })).toBeVisible()
  await expect.poll(async () =>
    (await page.locator('[data-slot="combobox-content"]').boundingBox())?.x ?? 0,
  ).toBeCloseTo(groupBox!.x, 0)
})

test("a label mapper keeps object references and primitive types distinct", async ({ consumer, page }) => {
  await page.goto(new URL("/combobox", consumer.url).href)
  const form = page.getByRole("form", { name: "Options with a label mapper" })
  const input = form.getByRole("combobox")
  const options = page.getByRole("listbox").getByRole("option")

  await input.fill("twin")
  await expect(options).toHaveText(["Hill", "Lake"])
  await input.press("ArrowDown")
  await expect(options.first()).toHaveAttribute("data-highlighted", "")
  await input.press("ArrowDown")
  await expect(options.last()).toHaveAttribute("data-highlighted", "")

  await input.fill("code")
  await expect(options).toHaveText(["Code (number)", "Code (string)"])
  await input.press("ArrowDown")
  await expect(options.first()).toHaveAttribute("data-highlighted", "")
  await input.press("ArrowDown")
  await expect(options.last()).toHaveAttribute("data-highlighted", "")

  await input.fill("forest")
  await expect(options).toHaveText(["Forest"])
  await options.first().click()
  expect(await form.evaluate((element) => new FormData(element as HTMLFormElement).get("option"))).toBe("forest")
})

test("groups provided for an empty query keep their own labels", async ({ consumer, page }) => {
  await page.goto(new URL("/combobox", consumer.url).href)
  const example = page.getByRole("region", { name: "Empty query group" })
  const input = example.getByRole("combobox")
  const list = page.getByRole("listbox")

  await input.press("ArrowDown")
  await expect(list.getByRole("group", { name: "0", exact: true }).getByRole("option")).toHaveText("Recent")
  await input.fill("tok")
  await expect(list.getByRole("group", { name: "Cities" }).getByRole("option")).toHaveText("Tokyo")
})
