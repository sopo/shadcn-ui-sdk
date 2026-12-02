import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { expect } from "@playwright/test"

import { test } from "./consumer"

test("the installed Alert Dialog works with stock Button and keeps keyboard focus inside until dismissed", async ({
  consumer,
  page,
  request,
}) => {
  const item = await request.get(consumer.registryUrl + "alert-dialog.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    name: "alert-dialog",
    registryDependencies: ["button"],
    files: expect.arrayContaining([expect.objectContaining({ target: "@ui/alert-dialog.tsx" })]),
  })
  const installed = await readFile(join(consumer.directory, "src/design/ui/alert-dialog.tsx"), "utf8")
  expect(installed).toContain("@ui-sdk/react/alert-dialog")
  const stockButton = await readFile(join(consumer.directory, "src/design/stock-alert-dialog/button.tsx"), "utf8")
  expect(stockButton).toContain("@base-ui/react/button")

  const [stockButtonModule] = await Promise.all([
    page.waitForResponse(
      (response) => new URL(response.url()).pathname === "/src/design/stock-alert-dialog/button.tsx",
      { timeout: 5_000 },
    ),
    page.goto(new URL("/alert-dialog", consumer.url).href),
  ])
  expect(stockButtonModule.ok()).toBe(true)
  const trigger = page.getByRole("region", { name: "Default" }).getByRole("button", { name: "Show Dialog" })
  const dialog = page.getByRole("alertdialog", { name: "Are you absolutely sure?" })

  await trigger.press("Enter")
  await expect(dialog).toBeVisible()
  await expect(dialog).toHaveAccessibleDescription(/permanently delete your account/)
  const cancel = dialog.getByRole("button", { name: "Cancel" })
  const action = dialog.getByRole("button", { name: "Continue" })
  await expect(cancel).toBeFocused()
  await page.keyboard.press("Shift+Tab")
  await expect(action).toBeFocused()
  await page.keyboard.press("Tab")
  await expect(cancel).toBeFocused()

  await page.mouse.click(10, 10)
  await expect(dialog).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("the reference destructive dialog initially focuses Cancel before the description link", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/alert-dialog", consumer.url).href)
  const trigger = page.getByRole("region", { name: "Destructive" }).getByRole("button", { name: "Delete Chat" })
  await trigger.click()

  const dialog = page.getByRole("alertdialog", { name: "Delete chat?" })
  await expect(dialog.getByRole("link", { name: "Settings" })).toBeVisible()
  const cancel = dialog.getByRole("button", { name: "Cancel" })
  await expect(cancel).toBeFocused()

  await dialog.getByRole("button", { name: "Delete" }).click()
  await expect(dialog).toBeVisible()
  await cancel.click()
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("the reference small dialog renders media and a two-column footer", async ({ consumer, page }) => {
  await page.goto(new URL("/alert-dialog", consumer.url).href)
  const trigger = page.getByRole("region", { name: "Small with Media" }).getByRole("button", { name: "Show Dialog" })
  await trigger.click()

  const dialog = page.getByRole("alertdialog", { name: "Allow accessory to connect?" })
  await expect(dialog).toHaveAttribute("data-size", "sm")
  await expect(dialog.locator('[data-slot="alert-dialog-media"] svg')).toBeVisible()
  await expect(dialog.locator('[data-slot="alert-dialog-footer"]')).toHaveCSS("display", "grid")
  await dialog.getByRole("button", { name: "Allow", exact: true }).click()
  await expect(dialog).toBeVisible()
  await dialog.getByRole("button", { name: "Don't allow" }).click()
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})

for (const { region, triggerName, title, action, result } of [
  {
    region: "Confirm accessory connection",
    triggerName: "Connect Accessory",
    title: "Connect this accessory?",
    action: "Connect",
    result: "Accessory connected",
  },
  {
    region: "Confirm chat deletion",
    triggerName: "Delete Chat",
    title: "Delete this chat?",
    action: "Delete",
    result: "Chat deleted",
  },
]) {
  test(`Cancel preserves the pending decision and ${action} confirms it`, async ({ consumer, page }) => {
    await page.goto(new URL("/alert-dialog", consumer.url).href)
    const scenario = page.getByRole("region", { name: region })
    const trigger = scenario.getByRole("button", { name: triggerName })
    const status = scenario.getByRole("status")
    const dialog = page.getByRole("alertdialog", { name: title })
    const cancel = dialog.getByRole("button", { name: "Cancel" })

    await trigger.click()
    await cancel.click()
    await expect(dialog).toBeHidden()
    await expect(trigger).toBeFocused()
    await expect(status).toHaveText("Awaiting confirmation")

    await trigger.click()
    await dialog.getByRole("button", { name: action, exact: true }).click()
    await expect(dialog).toBeHidden()
    await expect(trigger).toBeFocused()
    await expect(status).toHaveText(result)
  })
}

test("an explicit portal places the popup and custom overlay within the supplied container", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/alert-dialog", consumer.url).href)
  const trigger = page.getByRole("button", { name: "Review Archive" })
  const container = page.getByTestId("dialog-container")
  const overlays = container.locator('[data-slot="alert-dialog-overlay"]')
  const dialog = container.getByRole("alertdialog", { name: "Archive this chat?" })

  await trigger.press("Enter")
  await expect(dialog).toBeVisible()
  await expect(overlays).toHaveCount(1)
  await expect(overlays).toBeVisible()

  await dialog.getByRole("button", { name: "Keep Chat" }).click()
  await expect(dialog).toBeHidden()
  await expect(container.locator('[data-slot="alert-dialog-content"]')).toBeAttached()
  await expect(trigger).toBeFocused()
})

test("a temporary portal mounts with the dialog and removes all children after its exit", async ({ consumer, page }) => {
  await page.goto(new URL("/alert-dialog", consumer.url).href)
  const container = page.getByTestId("temporary-dialog-container")
  const portal = container.locator('[data-slot="alert-dialog-portal"]')
  const trigger = page.getByRole("button", { name: "Review Draft" })
  const dialog = container.getByRole("alertdialog", { name: "Discard draft?" })
  const inspection = dialog.getByRole("button", { name: "Inspect Draft" })
  const blockControl = page.getByRole("checkbox", { name: "Block draft review" })

  await expect(portal).toHaveCount(0)
  await blockControl.check()
  await trigger.press("Enter")
  await expect(portal).toHaveCount(0)
  await expect(trigger).toBeFocused()

  await blockControl.uncheck()
  await trigger.press("Enter")
  await expect(container.getByText("Draft review is open")).toBeAttached()
  await expect(portal.locator('[data-slot="alert-dialog-overlay"]')).toBeVisible()
  await expect(inspection).toBeFocused()

  await page.keyboard.press("Escape")
  await expect(portal).toBeAttached({ timeout: 300 })
  await expect(portal).toHaveCount(0)
  await expect(blockControl).toBeFocused()

  await trigger.press("Enter")
  await expect(inspection).toBeFocused()
})

test("a default-open dialog focuses its initial control inside the portal", async ({ consumer, page }) => {
  await page.goto(new URL("/alert-dialog?open-draft", consumer.url).href)
  const dialog = page.getByTestId("temporary-dialog-container")
    .getByRole("alertdialog", { name: "Discard draft?" })
  await expect(dialog.getByRole("button", { name: "Inspect Draft" })).toBeFocused()
})

test("the explicit portal contains the overlay and popup without native popovers", async ({ consumer, page }) => {
  await page.addInitScript(() => {
    Reflect.deleteProperty(HTMLElement.prototype, "showPopover")
  })
  await page.goto(new URL("/alert-dialog", consumer.url).href)
  // Disabling the method leaves Chromium's built-in hidden popover style in place.
  await page.addStyleTag({ content: "[popover]:not([hidden]) { display: block }" })
  const trigger = page.getByRole("button", { name: "Review Archive" })
  const portal = page.getByTestId("dialog-container").locator('[data-slot="alert-dialog-portal"]')
  const dialog = portal.getByRole("alertdialog", { name: "Archive this chat?" })

  await trigger.press("Enter")
  await expect(portal.locator('[data-slot="alert-dialog-overlay"]')).toBeVisible()
  await expect(dialog.getByRole("button", { name: "Keep Chat" })).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})

for (const { name, region, overlayCount } of [
  { name: "uses the existing overlay", region: "Nested dialogs", overlayCount: 1 },
  { name: "renders a forced overlay", region: "Nested dialogs with forced overlay", overlayCount: 2 },
]) {
  test(`a nested dialog ${name} and returns focus to its own trigger`, async ({ consumer, page }) => {
    await page.goto(new URL("/alert-dialog", consumer.url).href)
    const outerTrigger = page.getByRole("region", { name: region, exact: true })
      .getByRole("button", { name: "Review Account" })
    const innerTrigger = page.getByRole("button", { name: "Review Email" })
    const overlays = page.locator('[data-slot="alert-dialog-overlay"][data-open]')

    await outerTrigger.click()
    await expect(overlays).toHaveCount(1)
    await innerTrigger.click()
    await expect(page.getByRole("button", { name: "Keep Email" })).toBeFocused()
    await expect(overlays).toHaveCount(overlayCount)

    await page.keyboard.press("Escape")
    await expect(innerTrigger).toBeFocused()
    await page.keyboard.press("Escape")
    await expect(outerTrigger).toBeFocused()
  })
}
