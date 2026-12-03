import { expect, test } from "@playwright/test"

test("Scroll Area is navigable and exposes live, copyable examples", async ({ context, page }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/installation")
  const navigation = page.getByRole("navigation", { name: "Documentation", exact: true })
  const link = navigation.getByRole("link", { name: "Scroll Area", exact: true })
  await expect(link).toBeVisible()
  await link.click()
  await expect(page.getByRole("heading", { name: "Scroll Area", exact: true })).toBeVisible()

  const clipboard = () => page.evaluate(() => navigator.clipboard.readText())
  const preview = page.getByRole("region", { name: "Scroll Area preview" })
  const viewport = preview.locator('[data-slot="scroll-area-viewport"]')
  await expect(viewport.getByRole("heading", { name: "Tags" })).toBeVisible()
  await viewport.press("PageDown")
  await expect.poll(() => viewport.evaluate((element) => element.scrollTop)).toBeGreaterThan(0)
  await preview.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(clipboard).toContain('from "@/components/ui/scroll-area"')

  const installation = page.getByRole("region", { name: "Installation" })
  await installation.getByRole("button", { name: "Copy command" }).click()
  await expect.poll(clipboard).toBe("pnpm dlx shadcn@latest add @ui-sdk/scroll-area")

  const horizontal = page.getByRole("group", { name: "Horizontal preview" })
  await expect(horizontal.locator('[data-slot="scroll-area-thumb"][data-orientation="horizontal"]'))
    .toBeVisible()
  const rtl = page.getByRole("group", { name: "RTL preview" })
  await expect(rtl.getByRole("heading", { name: "العلامات" })).toBeVisible()
  await rtl.getByRole("combobox", { name: "Language" }).selectOption("en")
  await expect(rtl.getByRole("heading", { name: "Tags" })).toHaveCSS("direction", "ltr")

  const props = page.getByRole("table", { name: "Scroll Area props" })
  await expect(props.getByRole("rowheader")).toHaveText(["ScrollBar.orientation"])
  await expect(props.getByRole("row", { name: /orientation.*vertical/ })).toBeVisible()
  await expect(page.getByRole("link", { name: "UI SDK Scroll Area API Reference" }))
    .toHaveAttribute("href", "https://ui-sdk.dev/docs/react/components/scroll-area#api-reference")
})
