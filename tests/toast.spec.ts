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
    await expect(pending.locator('[data-slot="toast-description"]')).toHaveText("Uploading report")
    await expect(pending).toHaveAttribute("data-front", "")

    await upload.getByRole("button", { name: button }).click()
    const settled = viewport.locator(`[data-type="${status}"]`)
    await expect(settled.locator('[data-slot="toast-description"]')).toHaveText(title)
    await expect(upload.getByLabel("Upload outcome")).toHaveText(
      status === "success" ? "Resolved: Report" : "Rejected: Upload failed",
    )
    await expect(pending).toHaveCount(0)
    await expect(order).toHaveText(ids!)
    await upload.getByRole("button", { name: "Clear uploads" }).click()
    await expect(order).toHaveText("reminder")
    await expect(viewport.getByText("Review the report", { exact: true })).toBeVisible()
  }
})

test("settles a persistent loading toast with the result type and timeout", async ({ consumer, page }) => {
  await page.clock.install()
  await page.goto(new URL("/toast", consumer.url).href)
  const upload = page.getByRole("region", { name: "Upload notifications" })
  const order = upload.getByLabel("Notification IDs")

  await upload.getByRole("button", { name: "Start persistent upload" }).click()
  await expect(order).toHaveText(/^toast-\d+$/)
  await upload.getByRole("button", { name: "Finish upload" }).click()
  await expect(upload.getByLabel("Upload outcome")).toHaveText("Resolved: Report")
  const viewport = page.getByRole("region", { name: "Project notifications" })
  await expect(viewport.locator('[data-type="success"]')).toContainText("Report uploaded")
  await expect(order).toBeEmpty({ timeout: 4000 })

  await upload.getByRole("button", { name: "Start persistent upload" }).click()
  await expect(order).toHaveText(/^toast-\d+$/)
  await upload.getByRole("button", { name: "Fail upload" }).click()
  const failed = viewport.locator('[data-type="error"]')
  await expect(failed).toContainText("Upload failed")
  await page.clock.fastForward(4000)
  await expect(failed).toBeVisible()
})

test("mounts a custom viewport list once across empty and stacked states and preserves its exit animation", async ({
  consumer, page,
}) => {
  await page.goto(new URL("/toast", consumer.url).href)
  const lists = page.getByLabel("Mounted notification lists")
  await expect(lists).toHaveText("1")

  const upload = page.getByRole("region", { name: "Upload notifications" })
  await upload.getByRole("button", { name: "Show reminder" }).click()
  await upload.getByRole("button", { name: "Start upload" }).click()
  await expect(lists).toHaveText("1")
  const viewport = page.getByRole("region", { name: "Project notifications" })
  const pending = viewport.locator('[data-type="loading"]')
  await expect(pending.getByText("Uploading report")).toBeVisible()
  await expect(viewport).toHaveAttribute("data-placement", "bottom")
  await expect(viewport).toHaveAttribute("data-slot", "toast-region")

  await upload.getByRole("button", { name: "Clear uploads" }).click()
  await expect(pending).toHaveAttribute("data-ending-style", "")
  await expect(pending).toHaveCount(0)
  await expect(lists).toHaveText("1")
  await expect(viewport.getByText("Review the report")).toBeVisible()
})

test("a viewport with no children does not render the queued toast", async ({ consumer, page }) => {
  await page.goto(new URL("/toast", consumer.url).href)
  await page.getByRole("button", { name: "Add to empty viewport" }).click()
  const viewport = page.getByRole("region", { name: "Empty notifications" })
  await expect(viewport).toBeAttached()
  await expect(viewport.getByRole("list")).toHaveCount(0)
  await expect(viewport.getByText("Hidden upload")).toHaveCount(0)
})

test("runs a composed action without closing its toast", async ({ consumer, page }) => {
  await page.goto(new URL("/toast", consumer.url).href)
  await page.getByRole("button", { name: "Show reminder" }).click()
  const viewport = page.getByRole("region", { name: "Project notifications" })
  const action = viewport.getByRole("button", { name: "Mark reviewed" })

  await action.click()
  await expect(viewport.getByRole("button", { name: "Reviewed" })).toBeVisible()
  await expect(viewport.getByText("Review the report")).toBeVisible()
})
