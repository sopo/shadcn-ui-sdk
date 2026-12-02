import { expect, test } from "@playwright/test"

test("Alert Dialog is navigable and its live preview, install command, and API are available", async ({
  context,
  page,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/accordion")
  const navigation = page.getByRole("navigation", { name: "Documentation", exact: true })
  await navigation.getByRole("link", { name: "Alert Dialog", exact: true }).click()
  await expect(page.getByRole("heading", { level: 1, name: "Alert Dialog" })).toBeVisible()

  const preview = page.getByRole("region", { name: "Alert Dialog preview" })
  const trigger = preview.getByRole("button", { name: "Show Dialog" })
  await trigger.press("Enter")
  const dialog = page.getByRole("alertdialog", { name: "Are you absolutely sure?" })
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole("button", { name: "Cancel" })).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()

  const clipboard = () => page.evaluate(() => navigator.clipboard.readText())
  await preview.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(clipboard).toContain('from "@/components/ui/alert-dialog"')
  await expect.poll(clipboard).toContain('from "@/components/ui/button"')

  const installation = page.getByRole("region", { name: "Installation" })
  await installation.getByRole("button", { name: "Copy command" }).click()
  await expect.poll(clipboard).toBe("pnpm dlx shadcn@latest add @ui-sdk/alert-dialog")

  const api = page.getByRole("region", { name: "API Reference" })
  await expect(api.getByRole("cell", { name: "AlertDialogContent.size" })).toBeVisible()
  await expect(api.getByRole("link", { name: "UI SDK Alert Dialog API Reference" }))
    .toHaveAttribute("href", "https://ui-sdk.dev/docs/react/components/alert-dialog#api-reference")
})

test("the small media preview fits mobile and follows the selected language", async ({ page }) => {
  await page.goto("/alert-dialog")
  await page.setViewportSize({ width: 390, height: 844 })
  const preview = page.getByRole("group", { name: "RTL preview" })
  await preview.getByRole("button", { name: "إظهار الحوار (صغير)" }).click()

  const dialog = page.getByRole("alertdialog", { name: "السماح للملحق بالاتصال؟" })
  await expect(dialog).toHaveAttribute("dir", "rtl")
  await expect(dialog).toHaveAttribute("lang", "ar")
  await expect(dialog.locator('[data-slot="alert-dialog-media"] svg')).toBeVisible()
  await expect.poll(async () => (await dialog.boundingBox())?.width).toBeLessThan(390)
})
