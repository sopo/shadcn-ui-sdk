import { expect, test } from "@playwright/test"

test("Dialog is navigable and its preview, install command, and API are available", async ({ context, page }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/accordion")
  await page.getByRole("navigation", { name: "Documentation", exact: true })
    .getByRole("link", { name: "Dialog", exact: true }).click({ timeout: 5_000 })
  await expect(page.getByRole("heading", { level: 1, name: "Dialog", exact: true })).toBeVisible()

  const preview = page.getByRole("region", { name: "Dialog preview", exact: true })
  const trigger = preview.getByRole("button", { name: "Open Dialog", exact: true })
  await trigger.press("Enter")
  const dialog = page.getByRole("dialog", { name: "Edit profile" })
  await expect(dialog.getByRole("textbox", { name: "Name", exact: true })).toBeFocused()
  await dialog.getByRole("button", { name: "Cancel" }).click()
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()

  const clipboard = () => page.evaluate(() => navigator.clipboard.readText())
  await preview.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(clipboard).toContain('from "@/components/ui/dialog"')
  await page.getByRole("region", { name: "Installation", exact: true })
    .getByRole("button", { name: "Copy command" }).click()
  await expect.poll(clipboard).toBe("pnpm dlx shadcn@latest add @ui-sdk/dialog")

  const api = page.getByRole("region", { name: "API Reference", exact: true })
  await expect(api.getByRole("cell", { name: "DialogContent.showCloseButton", exact: true })).toBeVisible()
  await expect(api.getByRole("cell", { name: "DialogFooter.showCloseButton", exact: true })).toBeVisible()
  await expect(api.getByRole("link", { name: "UI SDK Dialog API Reference" }))
    .toHaveAttribute("href", "https://ui-sdk.dev/docs/react/components/dialog#api-reference")
})
