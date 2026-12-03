import { expect } from "@playwright/test"

import { test } from "./consumer"

test("the registry serves Command for the consumer's configured UI directory", async ({ consumer, request }) => {
  const item = await request.get(consumer.registryUrl + "command.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    name: "command",
    registryDependencies: ["dialog", "input-group"],
    files: expect.arrayContaining([expect.objectContaining({
      target: "@ui/command.tsx",
      content: expect.stringContaining("@ui-sdk/react/command"),
    })]),
  })
})

test("the installed CommandInput exposes its slot and receives focus from the Input Group addon", async ({ consumer, page }) => {
  await page.goto(new URL("/command", consumer.url).href)
  const demo = page.getByRole("region", { name: "Command demo" })
  const input = demo.getByRole("combobox", { name: "Type a command or search..." })
  await expect(input).toHaveAttribute("data-slot", "command-input")

  await demo.locator('[data-slot="input-group-addon"]').click()
  await expect(input).toBeFocused()
})

test("the installed Command filters inferred item text and hides empty groups", async ({ consumer, page }) => {
  await page.goto(new URL("/command", consumer.url).href)
  const demo = page.getByRole("region", { name: "Command demo" })
  const input = demo.getByRole("combobox", { name: "Type a command or search..." })
  const list = demo.getByRole("listbox")
  const separator = list.locator('[data-slot="command-separator"]')
  await expect(list.getByRole("group", { name: "Suggestions" })).toBeVisible()
  await expect(separator).toBeVisible()

  await input.fill("billing")
  await expect(list.getByRole("option")).toHaveText(["Billing⌘B"])
  await expect(list.getByRole("group", { name: "Settings" })).toBeVisible()
  await expect(list.getByRole("group", { name: "Suggestions" })).toBeHidden()
  await expect(separator).toBeHidden()

  await input.fill("no-match")
  await expect(list.getByRole("option")).toHaveCount(0)
  await expect(demo.getByText("No results found.")).toBeVisible()
})

test("the installed CommandDialog supports keyboard selection, disabled items, and focus restoration", async ({ consumer, page }) => {
  await page.goto(new URL("/command", consumer.url).href)
  const actions = page.getByRole("region", { name: "Run an action" })
  const trigger = actions.getByRole("button", { name: "Choose an action" })
  await trigger.press("Enter")

  const dialog = page.getByRole("dialog", { name: "File actions" })
  const input = dialog.getByRole("combobox", { name: "Search file actions" })
  await expect(input).toBeFocused()
  const rename = dialog.getByRole("option", { name: "Rename file" })
  await expect(dialog.getByRole("option", { name: "Duplicate file" })).toBeDisabled()

  await input.press("ArrowDown")
  await expect(rename).toHaveAttribute("aria-selected", "true")
  await input.press("ArrowUp")
  await expect(dialog.getByRole("option", { name: "New file" })).toHaveAttribute("aria-selected", "true")
  await input.press("ArrowDown")
  await input.press("Enter")
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
  await expect(actions.getByRole("status")).toHaveText("Last action: rename")

  await trigger.press("Enter")
  await expect(input).toBeFocused()
  await input.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})
