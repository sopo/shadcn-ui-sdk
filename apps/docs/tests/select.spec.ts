import { expect, test } from "@playwright/test"

test("Select is navigable and offers a working preview, installed source, and API reference", async ({ context, page, request }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/scroll-area")
  const link = page.getByRole("navigation", { name: "Documentation", exact: true })
    .getByRole("link", { name: "Select", exact: true })
  await link.click()
  await expect(page).toHaveURL(/\/select$/)
  await expect(link).toHaveAttribute("aria-current", "page")
  await expect(page.getByRole("heading", { name: "Select", level: 1 })).toBeVisible()

  const preview = page.getByRole("region", { name: "Select preview" })
  const trigger = preview.getByRole("combobox")
  await expect(trigger).toHaveText("Select a fruit")
  await trigger.press("Enter")
  await page.getByRole("option", { name: "Banana" }).click()
  await expect(trigger).toHaveText("Banana")
  await expect(trigger).toBeFocused()

  const clipboard = () => page.evaluate(() => navigator.clipboard.readText())
  await preview.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(clipboard).toContain('from "@/components/ui/select"')
  await page.getByRole("region", { name: "Installation" })
    .getByRole("button", { name: "Copy command" }).click()
  await expect.poll(clipboard).toBe("pnpm dlx shadcn@latest add @ui-sdk/select")

  for (const title of ["Align Item With Trigger", "Groups", "Scrollable", "Disabled", "Invalid", "RTL"]) {
    await expect(page.getByRole("heading", { name: title, level: 3 })).toBeVisible()
  }
  await expect(page.getByRole("rowheader", { name: "SelectContent · alignItemWithTrigger" })).toBeVisible()
  await expect(page.getByRole("link", { name: "UI SDK Select API Reference" }))
    .toHaveAttribute("href", "https://ui-sdk.dev/docs/react/components/select#api-reference")

  const response = await request.get("/r/select.json")
  expect(response.ok()).toBe(true)
  expect((await response.json()).files).toEqual(expect.arrayContaining([
    expect.objectContaining({ target: "@ui/select.tsx", content: expect.stringContaining("@ui-sdk/react/select") }),
  ]))
})
