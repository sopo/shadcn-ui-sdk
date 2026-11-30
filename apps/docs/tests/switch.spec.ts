import { expect, test } from "@playwright/test"

test("Switch is navigable and exposes working previews and copyable examples", async ({ context, page }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/checkbox")
  const navigation = page.getByRole("navigation", { name: "Documentation", exact: true })
  await navigation.getByRole("link", { name: "Switch", exact: true }).click()
  await expect(page.getByRole("heading", { name: "Switch", exact: true })).toBeVisible()

  const preview = page.getByRole("region", { name: "Switch preview" })
  const demo = preview.getByRole("switch", { name: "Airplane Mode" })
  await demo.click()
  await expect(demo).toBeChecked()
  await preview.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain('from "@/components/ui/switch"')

  const installation = page.getByRole("region", { name: "Installation" })
  await installation.getByRole("button", { name: "Copy command" }).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe("pnpm dlx shadcn@latest add @ui-sdk/switch")

  const choice = page.getByRole("group", { name: "Choice Card preview" })
  const notifications = choice.getByRole("switch", { name: /Enable notifications/ })
  await expect(notifications).toBeChecked()
  await choice.getByText("Enable notifications").click()
  await expect(notifications).not.toBeChecked()

  const rtl = page.getByRole("group", { name: "RTL preview" }).getByRole("switch", {
    name: "المشاركة عبر الأجهزة",
  })
  await expect(rtl).toHaveAttribute("dir", "rtl")
  await rtl.press("Space")
  await expect(rtl).toBeChecked()

  await expect(page.getByRole("row", { name: /size.*default/ })).toBeVisible()
  await expect(page.getByRole("link", { name: "UI SDK Switch API Reference" }))
    .toHaveAttribute("href", "https://ui-sdk.dev/docs/react/components/switch#api-reference")
})
