import { expect } from "@playwright/test"

import { test } from "./consumer"

test("the stock CLI installs Toast at the configured UI alias and announces a timed event", async ({
  consumer, page, request,
}) => {
  const response = await request.get(consumer.registryUrl + "toast.json")
  expect(response.ok()).toBe(true)
  expect(await response.json()).toMatchObject({
    name: "toast",
    registryDependencies: ["button"],
    files: expect.arrayContaining([expect.objectContaining({ target: "@ui/toast.tsx" })]),
  })

  await page.goto(new URL("/toast", consumer.url).href)
  const trigger = page.getByRole("button", { name: "Show Toast", exact: true })
  await trigger.press("Enter")

  const viewport = page.getByRole("region", { name: "Notifications" })
  const message = viewport.getByText("Event created", { exact: true })
  await expect(message).toBeVisible()
  await expect(viewport.getByText("Sunday, December 3 at 9:00 AM")).toBeVisible()
  await expect(page.locator('[aria-live="polite"]')).toContainText("Event created")
  await expect(trigger).toBeFocused()
  await expect(message).toBeHidden({ timeout: 8000 })
})

test("renders the documented status types and announces a high priority error", async ({
  consumer, page,
}) => {
  await page.goto(new URL("/toast", consumer.url).href)
  const viewport = page.getByRole("region", { name: "Notifications" })
  for (const [type, message] of [
    ["Default", "Event has been created."],
    ["Success", "Event has been created."],
    ["Info", "Arrive 10 minutes before the event."],
    ["Warning", "The event cannot start before 8:00 AM."],
    ["Error", "The event could not be created."],
  ]) {
    await page.getByRole("button", { name: type, exact: true }).click()
    const item = viewport.locator(`[data-type="${type.toLowerCase()}"]`)
    await expect(item.getByText(message, { exact: true })).toBeVisible()
    await expect(item.locator('[data-slot="toast-icon"]')).toHaveCount(type === "Default" ? 0 : 1)
    if (type === "Error") {
      await expect(page.locator('[aria-live="assertive"]')).toContainText(message)
    }
    await item.getByRole("button", { name: "Close toast" }).click()
    await expect(item).toBeHidden()
  }
})

test("updates each promise toast in place among other notifications", async ({ consumer, page }) => {
  await page.goto(new URL("/toast", consumer.url).href)
  const upload = page.getByRole("region", { name: "Upload notifications" })
  const viewport = page.getByRole("region", { name: "Project notifications" })
  const order = upload.getByLabel("Notification IDs")

  await upload.getByRole("button", { name: "Show reminder" }).click()
  await expect(order).toHaveText("reminder")

  for (const [button, status, title] of [
    ["Finish upload", "success", "Report uploaded"],
    ["Fail upload", "error", "Upload failed"],
  ]) {
    await upload.getByRole("button", { name: "Start upload" }).click()
    await expect(order).toHaveText(/^\S+, reminder$/)
    const ids = await order.textContent()
    const pending = viewport.locator('[data-type="loading"]')
    await expect(pending.getByText("Uploading report", { exact: true })).toBeVisible()
    await expect(pending).toHaveAttribute("data-front", "")

    await upload.getByRole("button", { name: button }).click()
    await expect(viewport.getByText(title, { exact: true })).toBeVisible()
    await expect(viewport.locator(`[data-type="${status}"]`)).toHaveCount(1)
    await expect(pending).toHaveCount(0)
    await expect(order).toHaveText(ids!)
    await upload.getByRole("button", { name: "Clear uploads" }).click()
    await expect(order).toHaveText("reminder")
    await expect(viewport.getByText("Review the report", { exact: true })).toBeVisible()
  }
})
