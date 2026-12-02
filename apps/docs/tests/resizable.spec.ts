import { expect, test } from "@playwright/test"

test("Resizable is navigable and renders interactive, copyable documentation", async ({ context, page }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/radio-group")
  const navigation = page.getByRole("navigation", { name: "Documentation", exact: true })
  await navigation.getByRole("link", { name: "Resizable", exact: true }).click()
  await expect(page.getByRole("heading", { name: "Resizable", exact: true })).toBeVisible()

  const clipboard = () => page.evaluate(() => navigator.clipboard.readText())
  const preview = page.getByRole("region", { name: "Resizable preview" })
  await expect(preview.getByRole("separator")).toHaveCount(2)
  await preview.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(clipboard).toContain('from "@/components/ui/resizable"')

  const install = page.getByRole("region", { name: "Installation" })
  await install.getByRole("button", { name: "Copy command" }).click()
  await expect.poll(clipboard).toBe("pnpm dlx shadcn@latest add @ui-sdk/resizable")

  const vertical = page.getByRole("group", { name: "Vertical preview", exact: true })
  const handle = vertical.getByRole("separator")
  await expect(handle).toHaveAttribute("aria-orientation", "horizontal")
  await handle.press("ArrowDown")
  await expect(handle).toHaveAttribute("aria-valuenow", "30")
  const header = vertical.locator('[data-slot="resizable-panel"]').first()
  await expect.poll(async () => (await header.boundingBox())!.height).toBeCloseTo(59.1, 1)

  const controlled = page.getByRole("group", { name: "Controlled preview", exact: true })
  await controlled.getByRole("separator").press("ArrowRight")
  await expect(controlled.getByText("35%", { exact: true })).toBeVisible()

  await expect(page.getByRole("row", { name: /withHandle.*false/ })).toBeVisible()
  await expect(page.getByRole("link", { name: "UI SDK Resizable API Reference" }))
    .toHaveAttribute("href", "https://ui-sdk.dev/docs/react/components/resizable#api-reference")
})
