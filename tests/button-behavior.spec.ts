import { expect } from "@playwright/test"
import { test } from "./consumer"

test("a disabled Button suppresses click, Enter, and Space", async ({ consumer, page }) => {
  await page.goto(consumer.url)

  const button = page.getByRole("button", { name: "Unavailable action" })
  const activations = page.getByText("Unavailable action activations:", { exact: false })

  await expect(button).toBeDisabled()
  await button.click({ force: true })
  await button.press("Enter")
  await button.press("Space")
  await expect(button).not.toBeFocused()
  await expect(activations).toHaveText("Unavailable action activations: 0")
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
