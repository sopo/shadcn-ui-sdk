import { expect, test } from "@playwright/test"

test("Separator is navigable and exposes live, copyable examples", async ({ context, page }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/checkbox")
  const navigation = page.getByRole("navigation", { name: "Documentation", exact: true })
  await navigation.getByRole("link", { name: "Separator", exact: true }).click()
  await expect(page.getByRole("heading", { name: "Separator", exact: true })).toBeVisible()

  const clipboard = () => page.evaluate(() => navigator.clipboard.readText())
  const preview = page.getByRole("region", { name: "Separator preview" })
  await expect(preview.getByRole("separator")).toHaveCSS("height", "1px")
  await preview.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(clipboard).toContain('from "@/components/ui/separator"')

  const installation = page.getByRole("region", { name: "Installation" })
  await installation.getByRole("button", { name: "Copy command" }).click()
  await expect.poll(clipboard).toBe("pnpm dlx shadcn@latest add @ui-sdk/separator")

  const vertical = page.getByRole("group", { name: "Vertical preview" })
  await expect(vertical.getByRole("separator")).toHaveCount(2)
  await expect(vertical.getByRole("separator").first()).toHaveAttribute("aria-orientation", "vertical")
  const list = page.getByRole("group", { name: "List preview" })
  await expect(list.getByRole("separator")).toHaveCount(2)

  const rtl = page.getByRole("group", { name: "RTL preview" })
  await expect(rtl.getByRole("separator")).toHaveCSS("direction", "rtl")
  await rtl.getByRole("combobox", { name: "Language" }).selectOption("en")
  await expect(rtl.getByRole("separator")).toHaveCSS("direction", "ltr")

  await expect(page.getByRole("row", { name: /orientation.*horizontal/ })).toBeVisible()
  await expect(page.getByRole("row", { name: /decorative.*false/ })).toBeVisible()
  await expect(page.getByRole("link", { name: "UI SDK Separator API Reference" }))
    .toHaveAttribute("href", "https://ui-sdk.dev/docs/react/components/separator#api-reference")
})
