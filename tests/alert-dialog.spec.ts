import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { expect } from "@playwright/test"

import { test } from "./consumer"

test("the installed Alert Dialog labels the confirmation and keeps keyboard focus inside until dismissed", async ({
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
  expect(consumer.stockButtonSource).toContain("@base-ui/react/button")

  await page.goto(new URL("/alert-dialog", consumer.url).href)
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
