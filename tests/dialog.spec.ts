import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { expect } from "@playwright/test"

import { test } from "./consumer"

test("the installed Dialog traps focus and dismisses by Escape or outside press", async ({ consumer, page, request }) => {
  const item = await request.get(consumer.registryUrl + "dialog.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    name: "dialog",
    registryDependencies: ["button"],
    files: expect.arrayContaining([expect.objectContaining({ target: "@ui/dialog.tsx" })]),
  })
  const source = await readFile(join(consumer.directory, "src/design/ui/dialog.tsx"), "utf8")
  expect(source).toContain("@ui-sdk/react/dialog")

  await page.goto(new URL("/dialog", consumer.url).href)
  const trigger = page.getByRole("button", { name: "Open Dialog" })
  const dialog = page.getByRole("dialog", { name: "Edit profile" })

  await trigger.press("Enter")
  await expect(dialog).toBeVisible()
  await expect(dialog).toHaveAccessibleDescription(/Make changes to your profile here/)
  await expect(dialog.getByRole("textbox", { name: "Name", exact: true })).toBeFocused()
  await page.keyboard.press("Shift+Tab")
  await expect(dialog.getByRole("button", { name: "Close", exact: true })).toBeFocused()
  await page.keyboard.press("Tab")
  await expect(dialog.getByRole("textbox", { name: "Name", exact: true })).toBeFocused()

  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()

  await trigger.click()
  await expect(dialog).toBeVisible()
  await page.mouse.click(5, 5)
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("the reference examples support custom close controls and hiding the icon button", async ({ consumer, page }) => {
  await page.goto(new URL("/dialog", consumer.url).href)
  const shareTrigger = page.getByRole("button", { name: "Share", exact: true })
  const share = page.getByRole("dialog", { name: "Share link" })
  const footerClose = share.locator('[data-slot="dialog-footer"]').getByRole("button", { name: "Close" })

  await expect(shareTrigger).toBeVisible()
  await shareTrigger.click()
  await expect(share.getByRole("button", { name: "Close", exact: true })).toHaveCount(2)
  await footerClose.click()
  await expect(share).toBeHidden()
  await expect(shareTrigger).toBeFocused()

  await shareTrigger.click()
  await share.getByRole("button", { name: "Close", exact: true }).last().click()
  await expect(share).toBeHidden()
  await expect(shareTrigger).toBeFocused()

  const trigger = page.getByRole("button", { name: "No Close Button" })
  const dialog = page.getByRole("dialog", { name: "No Close Button" })
  await trigger.press("Enter")
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole("button")).toHaveCount(0)
  await dialog.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("the sticky footer stays visible while the reference body scrolls on mobile", async ({ consumer, page }) => {
  await page.setViewportSize({ width: 320, height: 420 })
  await page.goto(new URL("/dialog", consumer.url).href)
  const trigger = page.getByRole("button", { name: "Sticky Footer", exact: true })
  await expect(trigger).toBeVisible()
  await trigger.click()

  const dialog = page.getByRole("dialog", { name: "Sticky Footer" })
  const close = dialog.locator('[data-slot="dialog-footer"]').getByRole("button", { name: "Close" })
  const scrollArea = dialog.getByText(/^Lorem ipsum dolor sit amet/).first().locator("..")
  await expect(dialog).toBeInViewport({ ratio: 1 })
  await expect(close).toBeInViewport({ ratio: 1 })
  await scrollArea.hover()
  const beforeScroll = await close.boundingBox()
  await page.mouse.wheel(0, 450)
  await expect.poll(() => scrollArea.evaluate((element) => element.scrollTop)).toBeGreaterThan(0)
  await expect.poll(async () => Math.abs((await close.boundingBox())!.y - beforeScroll!.y)).toBeLessThan(2)
  await expect(close).toBeInViewport({ ratio: 1 })
  await close.click()
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("an explicit DialogPortal keeps the custom overlay and popup in its container", async ({ consumer, page }) => {
  await page.goto(new URL("/dialog", consumer.url).href)
  const container = page.locator("#dialog-portal-container")
  const trigger = page.getByRole("button", { name: "Review Project" })
  const dialog = container.getByRole("dialog", { name: "Project details" })
  await expect(trigger).toBeVisible()
  await trigger.press("Enter")

  await expect(dialog).toBeVisible()
  await expect(container.locator('[data-slot="dialog-overlay"]')).toHaveCount(1)
  await expect(container.locator('[data-slot="dialog-overlay"]')).toBeVisible()
  const close = dialog.getByRole("button", { name: "Close", exact: true })
  await expect(close).toBeFocused()
  await close.click()
  await expect(dialog).toBeHidden()
  await expect(container.locator('[data-slot="dialog-content"]')).toBeAttached()
  await expect(trigger).toBeFocused()
})

test("a custom overlay rendered through a Portal callback replaces the default overlay", async ({ consumer, page }) => {
  await page.goto(new URL("/dialog", consumer.url).href)
  const container = page.getByTestId("project-portal-container")
  const overlays = container.locator('[data-slot="dialog-overlay"]')
  const customOverlay = container.getByTestId("project-backdrop")
  const dialog = container.getByRole("dialog", { name: "Project inspection" })

  await page.getByRole("button", { name: "Inspect Project" }).click()
  await expect(dialog).toBeVisible()
  await expect(customOverlay).toBeVisible()
  await expect(overlays).toHaveCount(1)

  const toggleBackdrop = dialog.getByRole("button", { name: "Toggle custom backdrop" })
  await toggleBackdrop.click()
  await expect(customOverlay).toHaveCount(0)
  await expect(overlays).toHaveCount(1)
  await expect(overlays).toBeVisible()

  await toggleBackdrop.click()
  await expect(customOverlay).toBeVisible()
  await expect(overlays).toHaveCount(1)
})

test("DialogPortal waits for a container supplied by a callback ref", async ({ consumer, page }) => {
  await page.goto(new URL("/dialog", consumer.url).href)
  const dialog = page.getByRole("dialog", { name: "Delayed project details" })
  const mountTarget = page.getByRole("button", { name: "Mount Project Portal" })
  await expect(mountTarget).toBeVisible()
  await expect(dialog).toHaveCount(0)

  await mountTarget.click()
  const container = page.getByTestId("delayed-portal-container")
  const containedDialog = container.getByRole("dialog", { name: "Delayed project details" })
  await expect(containedDialog).toBeVisible()
  await expect(containedDialog.getByRole("button", { name: "Close", exact: true })).toBeFocused()
})
