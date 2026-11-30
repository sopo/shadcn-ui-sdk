import { expect } from "@playwright/test"
import { test } from "./consumer"

test("Button scales on press and respects reduced motion", async ({ consumer, page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.goto(consumer.url)

  const button = page.getByRole("button", { name: "Default", exact: true })
  await button.hover()
  await expect(button).toHaveCSS("scale", "none")
  await page.mouse.down()
  await expect(button).toHaveCSS("scale", "0.97")
  await page.mouse.up()
  await expect(button).toHaveCSS("scale", "none")

  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.mouse.down()
  await expect(button).toHaveCSS("scale", "none")
  await expect(button).toHaveCSS("translate", "none")
  await page.mouse.up()
})

test("a disabled Button suppresses click, Enter, and Space", async ({ consumer, page }) => {
  await page.goto(consumer.url)

  const button = page.getByRole("button", { name: "Unavailable action" })
  const runs = page.getByText("Unavailable action runs:", { exact: false })

  await expect(button).toBeDisabled()
  await button.click({ force: true })
  await button.press("Enter")
  await button.press("Space")
  await expect(button).not.toBeFocused()
  await expect(runs).toHaveText("Unavailable action runs: 0")
})

test("a slow Button action shows progress and blocks repeat presses until it settles", async ({
  consumer,
  page,
}) => {
  await page.goto(consumer.url)

  const button = page.getByRole("button", { name: "Save changes" })
  const attempts = page.getByText("Save attempts:", { exact: false })
  const progress = page.getByText("Saving…", { exact: true })
  const announcement = page.locator('[aria-live="polite"]').filter({ hasText: "Saving changes" })

  await expect(attempts).toHaveText("Save attempts: 0")
  await expect(announcement).toHaveCount(0)
  await expect(progress).toBeHidden()
  await button.click()
  await expect(button).toHaveAttribute("aria-busy", "true")
  await expect(button).toHaveAttribute("aria-disabled", "true")
  await expect(button).toBeFocused()
  await expect(progress).toBeVisible()

  await button.click({ force: true })
  await page.keyboard.press("Enter")
  await page.keyboard.press("Space")
  await expect(attempts).toHaveText("Save attempts: 1")

  await expect(announcement).toHaveText("Saving changes")
  await expect(button).toHaveAttribute("aria-busy", "true")
  await expect(button).toBeFocused()

  await expect(button).not.toHaveAttribute("aria-busy", "true")
  await expect(button).toBeEnabled()
  await expect(progress).toBeHidden()
  await page.keyboard.press("Enter")
  await expect(attempts).toHaveText("Save attempts: 2")
})
