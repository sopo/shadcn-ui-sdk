import { expect, test } from "@playwright/test"

test("Sheet is navigable and offers an interactive preview, installation, and API reference", async ({ context, page }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/separator")
  await page.getByRole("navigation", { name: "Documentation", exact: true })
    .getByRole("link", { name: "Sheet", exact: true }).click({ timeout: 5_000 })
  await expect(page.getByRole("heading", { level: 1, name: "Sheet", exact: true })).toBeVisible()

  const preview = page.getByRole("region", { name: "Sheet preview" })
  const trigger = preview.getByRole("button", { name: "Open", exact: true })
  await trigger.press("Enter")
  const sheet = page.getByRole("dialog", { name: "Edit profile" })
  await expect(sheet.getByRole("textbox", { name: "Name", exact: true })).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(sheet).toBeHidden()
  await expect(trigger).toBeFocused()

  const clipboard = () => page.evaluate(() => navigator.clipboard.readText())
  await preview.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(clipboard).toContain('from "@/components/ui/sheet"')
  await page.getByRole("region", { name: "Installation" })
    .getByRole("button", { name: "Copy command" }).click()
  await expect.poll(clipboard).toBe("pnpm dlx shadcn@latest add @ui-sdk/sheet")

  for (const heading of ["Side", "No Close Button", "RTL"]) {
    await expect(page.getByRole("heading", { level: 3, name: heading, exact: true })).toBeVisible()
  }
  const api = page.getByRole("region", { name: "API Reference" })
  await expect(api.getByRole("cell", { name: "SheetContent.side", exact: true })).toBeVisible()
  await expect(api.getByRole("cell", { name: "SheetContent.showCloseButton", exact: true })).toBeVisible()
  await expect(api.getByRole("link", { name: "UI SDK Dialog API Reference" }))
    .toHaveAttribute("href", "https://ui-sdk.dev/docs/react/components/dialog#api-reference")
})
