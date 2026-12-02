import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { expect } from "@playwright/test"

import { test } from "./consumer"

test("the stock CLI installs Dropdown Menu at the consumer UI alias", async ({
  consumer,
  page,
  request,
}) => {
  const item = await request.get(consumer.registryUrl + "dropdown-menu.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    name: "dropdown-menu",
    type: "registry:ui",
    files: expect.arrayContaining([
      expect.objectContaining({ target: "@ui/dropdown-menu.tsx" }),
    ]),
  })

  const source = await readFile(join(consumer.directory, "src/design/ui/dropdown-menu.tsx"), "utf8")
  expect(source).toContain("@ui-sdk/react/menu")

  await page.goto(new URL("/dropdown-menu", consumer.url).href)
  const basic = page.getByRole("region", { name: "Basic", exact: true })
  const trigger = basic.getByRole("button", { name: "Open" })
  await trigger.click()
  await expect(page.getByRole("menuitem", { name: "Profile", exact: true })).toBeVisible()
  await expect(page.getByRole("menu")).toHaveAttribute("data-slot", "dropdown-menu-content")
})

test("navigates by arrows and typeahead, activates an item and restores focus", async ({ consumer, page }) => {
  await page.goto(new URL("/dropdown-menu", consumer.url).href)
  const trigger = page.getByRole("button", { name: "Manage project" })
  const menu = page.getByRole("menu")
  const rename = menu.getByRole("menuitem", { name: /Rename/ })
  const duplicate = menu.getByRole("menuitem", { name: "Duplicate" })
  const transfer = menu.getByRole("menuitem", { name: "Transfer" })

  await trigger.press("ArrowDown")
  await expect(rename).toBeFocused()
  await expect(rename.getByText("F2")).toBeVisible()
  await page.keyboard.press("ArrowDown")
  await expect(duplicate).toBeFocused()
  await page.keyboard.press("ArrowDown")
  await expect(transfer).toBeFocused()
  await expect(transfer).toHaveAttribute("aria-disabled", "true")
  await page.keyboard.press("Enter")
  await expect(menu).toBeVisible()
  await expect(page.getByText("Project action: None")).toBeVisible()

  await page.keyboard.press("d")
  await expect(duplicate).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(menu).toBeHidden()
  await expect(trigger).toBeFocused()
  await expect(page.getByText("Project action: Duplicate")).toBeVisible()

  await trigger.press("Enter")
  await expect(menu).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(menu).toBeHidden()
  await expect(trigger).toBeFocused()

  await trigger.click()
  await expect(menu).toBeVisible()
  await page.mouse.click(1, 1)
  await expect(menu).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("uses consumer theme tokens for the popup and the destructive state", async ({ consumer, page }) => {
  await page.goto(new URL("/dropdown-menu", consumer.url).href)
  await page.addStyleTag({ content: ":root { --popover: #112233; --destructive: #dd2244; }" })
  const example = page.getByRole("region", { name: "Destructive", exact: true })
  await example.getByRole("button", { name: "Actions" }).click()
  const deletion = page.getByRole("menuitem", { name: "Delete", exact: true })
  await expect(page.getByRole("menu")).toHaveCSS("background-color", "rgb(17, 34, 51)")
  await expect(deletion).toHaveCSS("color", "rgb(221, 34, 68)")
  await deletion.hover()
  await expect(deletion).toHaveCSS("color", "rgb(221, 34, 68)")
})

test("controlled checkbox items without values and controlled radio items retain their selections", async ({ consumer, page }) => {
  await page.goto(new URL("/dropdown-menu", consumer.url).href)
  const checkboxTrigger = page.getByRole("region", { name: "Checkboxes", exact: true }).getByRole("button", { name: "Open" })
  await checkboxTrigger.click()
  const statusBar = page.getByRole("menuitemcheckbox", { name: "Status Bar" })
  const panel = page.getByRole("menuitemcheckbox", { name: "Panel" })
  const activityBar = page.getByRole("menuitemcheckbox", { name: "Activity Bar" })
  await expect(statusBar).toHaveAttribute("aria-checked", "true")
  await expect(panel).toHaveAttribute("aria-checked", "false")
  await expect(activityBar).toHaveAttribute("aria-disabled", "true")
  await panel.click()
  await expect(panel).toHaveAttribute("aria-checked", "true")
  await expect(statusBar).toHaveAttribute("aria-checked", "true")
  await expect(panel.locator('[data-slot="menu-item-indicator"]')).toBeVisible()
  await page.keyboard.press("Escape")
  await checkboxTrigger.click()
  await expect(panel).toHaveAttribute("aria-checked", "true")
  await page.keyboard.press("Escape")

  const radioTrigger = page.getByRole("region", { name: "Radio Group", exact: true }).getByRole("button", { name: "Open" })
  await radioTrigger.press("ArrowDown")
  const top = page.getByRole("menuitemradio", { name: "Top" })
  const bottom = page.getByRole("menuitemradio", { name: "Bottom" })
  await expect(top).toBeFocused()
  await expect(bottom).toHaveAttribute("aria-checked", "true")
  await page.keyboard.press("Space")
  await expect(top).toHaveAttribute("aria-checked", "true")
  await expect(bottom).toHaveAttribute("aria-checked", "false")
})

for (const { name, triggerName, parentName, childName, openKey, closeKey } of [
  { name: "Submenu", triggerName: "Open", parentName: "Invite users", childName: "Email", openKey: "ArrowRight", closeKey: "ArrowLeft" },
  { name: "RTL", triggerName: "افتح القائمة", parentName: "الحساب", childName: "الملف الشخصي", openKey: "ArrowLeft", closeKey: "ArrowRight" },
]) {
  test(`the ${name} example opens its explicit submenu portal in the reading direction`, async ({ consumer, page }) => {
    await page.goto(new URL("/dropdown-menu", consumer.url).href)
    const example = page.getByRole("region", { name, exact: true })
    const trigger = example.getByRole("button", { name: triggerName, exact: true })
    const parent = page.getByRole("menuitem", { name: parentName, exact: true })
    const child = page.getByRole("menuitem", { name: childName, exact: true })

    await trigger.press("ArrowDown")
    if (name === "Submenu") await page.keyboard.press("ArrowDown")
    await expect(parent).toBeFocused()
    await page.keyboard.press(openKey)
    await expect(child).toBeFocused()
    await page.keyboard.press(closeKey)
    await expect(child).toBeHidden()
    await expect(parent).toBeFocused()
    await page.keyboard.press("Escape")
    await expect(trigger).toBeFocused()
  })
}

test("an explicit submenu portal container preserves modal keyboard and pointer interaction", async ({ consumer, page }) => {
  await page.goto(new URL("/dropdown-menu", consumer.url).href)
  const trigger = page.getByRole("button", { name: "Open targeted menu" })
  const parent = page.getByRole("menuitem", { name: "More actions" })
  const container = page.getByTestId("submenu-container")
  const popup = container.getByRole("menu")
  const action = popup.getByRole("menuitem", { name: "Select action" })
  const outside = container.getByRole("button", { name: "Outside action" })

  await trigger.press("ArrowDown")
  await expect(parent).toBeFocused()
  await page.keyboard.press("ArrowRight")
  await expect(action).toBeFocused()
  await expect(popup).toHaveAttribute("data-slot", "dropdown-menu-sub-content")
  await expect(outside).toHaveAttribute("inert", "")
  await page.keyboard.press("Escape")
  await expect(parent).toBeFocused()

  await parent.hover()
  await action.click()
  await expect(page.getByText("Selections: 1")).toBeVisible()
  await expect(trigger).toBeFocused()
  await expect(outside).not.toHaveAttribute("inert", "")
})

test("resolves logical sides relative to the trigger", async ({ consumer, page }) => {
  await page.goto(new URL("/dropdown-menu", consumer.url).href)
  const example = page.getByRole("region", { name: "Sides", exact: true })
  for (const [name, side] of [["inline start", "left"], ["inline end", "right"]]) {
    await example.getByRole("button", { name, exact: true }).click()
    await expect(page.getByRole("menu")).toHaveAttribute("data-side", side)
    await page.keyboard.press("Escape")
  }
})

test("works inside a stock shadcn Dialog with independent dismissal and focus return", async ({ consumer, page }) => {
  await page.goto(new URL("/dropdown-menu", consumer.url).href)
  await page.emulateMedia({ reducedMotion: "reduce" })
  const dialogTrigger = page.getByRole("button", { name: "Open Dialog" })
  await dialogTrigger.click()

  const dialog = page.getByRole("dialog", { name: "Dropdown Menu Example" })
  const menuTrigger = dialog.getByRole("button", { name: "Open Menu" })
  await menuTrigger.press("ArrowDown")
  await expect(dialog.getByRole("menuitem", { name: "Copy", exact: true })).toBeFocused()
  await page.keyboard.press("m")
  const moreOptions = dialog.getByRole("menuitem", { name: "More Options" })
  await expect(moreOptions).toBeFocused()
  await page.keyboard.press("ArrowRight")
  const savePage = dialog.getByRole("menuitem", { name: "Save Page..." })
  await expect(savePage).toBeFocused()
  await savePage.click()
  await expect(dialog.getByRole("menu")).toBeHidden()
  await expect(dialog).toBeVisible()
  await expect(menuTrigger).toBeFocused()

  await menuTrigger.click()
  await expect(dialog.getByRole("menu")).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(dialog.getByRole("menu")).toBeHidden()
  await expect(dialog).toBeVisible()
  await expect(menuTrigger).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(dialogTrigger).toBeFocused()
})
