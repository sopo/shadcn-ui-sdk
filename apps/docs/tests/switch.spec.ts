import { expect, test } from "@playwright/test"

test("Switch choice cards fit the preview at desktop and mobile widths", async ({ page }) => {
  await page.goto("/switch")
  const preview = page.getByRole("group", { name: "Choice Card preview" })
  const cards = preview.locator("label")
  await expect(cards).toHaveCount(2)

  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 800 })

    const previewBox = (await preview.boundingBox())!
    for (const card of await cards.all()) {
      const cardBox = (await card.boundingBox())!
      const switchBox = (await card.getByRole("switch").boundingBox())!

      expect(cardBox.width).toBeGreaterThan(previewBox.width / 2)
      expect(cardBox.x).toBeGreaterThan(previewBox.x)
      expect(switchBox.x + switchBox.width).toBeLessThan(cardBox.x + cardBox.width)
      expect(cardBox.x + cardBox.width).toBeLessThan(previewBox.x + previewBox.width)
    }
  }
})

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

  const rtlPreview = page.getByRole("group", { name: "RTL preview" })
  const rtl = rtlPreview.getByRole("switch", { name: "المشاركة عبر الأجهزة" })
  await expect(rtl).toHaveCSS("direction", "rtl")
  await rtl.press("Space")
  await expect(rtl).toBeChecked()

  const language = rtlPreview.getByRole("combobox", { name: "Language" })
  await language.selectOption("en")
  const english = rtlPreview.getByRole("switch", { name: "Share across devices" })
  await expect(english).toHaveCSS("direction", "ltr")
  await expect(english).toBeChecked()

  await language.selectOption("he")
  const hebrew = rtlPreview.getByRole("switch", { name: "שיתוף בין מכשירים" })
  await expect(hebrew).toHaveCSS("direction", "rtl")

  await expect(page.getByRole("row", { name: /size.*default/ })).toBeVisible()
  await expect(page.getByRole("link", { name: "UI SDK Switch API Reference" }))
    .toHaveAttribute("href", "https://ui-sdk.dev/docs/react/components/switch#api-reference")
})
