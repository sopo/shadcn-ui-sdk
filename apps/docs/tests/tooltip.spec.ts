import { expect, test } from "@playwright/test"

test("Tooltip is navigable and exposes working previews and copyable examples", async ({ context, page }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/checkbox")
  const navigation = page.getByRole("navigation", { name: "Documentation", exact: true })
  await navigation.getByRole("link", { name: "Tooltip", exact: true }).click()
  await expect(page.getByRole("heading", { name: "Tooltip", exact: true })).toBeVisible()

  const preview = page.getByRole("region", { name: "Tooltip preview" })
  const trigger = preview.getByRole("button", { name: "Hover", exact: true })
  const tooltip = preview.getByRole("tooltip", { name: "Add to library" })
  await expect(trigger).toHaveAccessibleDescription("Add to library")
  await trigger.hover()
  await expect(tooltip).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(tooltip).toBeHidden()

  await preview.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain('from "@/components/ui/tooltip"')
  const installation = page.getByRole("region", { name: "Installation" })
  await installation.getByRole("button", { name: "Copy command" }).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe("pnpm dlx shadcn@latest add @ui-sdk/tooltip")

  const shortcut = page.getByRole("group", { name: "With keyboard shortcut preview" })
  await shortcut.getByRole("button", { name: "Save Changes S" }).hover()
  await expect(shortcut.getByRole("tooltip").getByText("S", { exact: true })).toBeVisible()

  const rtl = page.getByRole("group", { name: "RTL preview" })
  await rtl.getByRole("button", { name: "بداية السطر" }).hover()
  await expect(rtl.getByRole("tooltip")).toHaveAttribute("data-side", "right")

  await expect(page.getByRole("link", { name: "UI SDK Tooltip API Reference" }))
    .toHaveAttribute("href", "https://ui-sdk.dev/docs/react/components/tooltip#api-reference")
})
