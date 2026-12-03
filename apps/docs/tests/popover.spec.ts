import { expect, test } from "@playwright/test"

test("the Popover page links from the docs and provides a live preview, install command, and API", async ({
  context,
  page,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/accordion")
  const navigation = page.getByRole("navigation", { name: "Documentation", exact: true })
  const link = navigation.getByRole("link", { name: "Popover", exact: true })
  await expect(link).toBeVisible()
  await link.click()
  await expect(page.getByRole("heading", { level: 1, name: "Popover" })).toBeVisible()

  const preview = page.getByRole("region", { name: "Popover preview" })
  const trigger = preview.getByRole("button", { name: "Open popover", exact: true })
  await trigger.press("Enter")
  const popup = page.getByRole("dialog")
  await expect(popup.getByRole("textbox", { name: "Width", exact: true })).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(trigger).toBeFocused()

  const clipboard = () => page.evaluate(() => navigator.clipboard.readText())
  await preview.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(clipboard).toContain('from "@/components/ui/popover"')

  const installation = page.getByRole("region", { name: "Installation" })
  await installation.getByRole("button", { name: "Copy command" }).click()
  await expect.poll(clipboard).toBe("pnpm dlx shadcn@latest add @ui-sdk/popover")
  await expect(page.getByRole("heading", { name: "Usage" })).toBeVisible()
  await expect(page.getByRole("heading", { name: "With Form" })).toBeVisible()

  const api = page.getByRole("region", { name: "API Reference" })
  await expect(api.getByRole("cell", { name: "PopoverContent.side", exact: true })).toBeVisible()
  await expect(api.getByRole("row")).toHaveCount(2)
  await expect(api.getByRole("link", { name: "UI SDK Popover API Reference" }))
    .toHaveAttribute("href", "https://ui-sdk.dev/docs/react/components/popover#api-reference")
})

test("the demo popup fits the viewport at 320 pixels", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await page.goto("/popover")
  const preview = page.getByRole("region", { name: "Popover preview" })
  await preview.getByRole("button", { name: "Open popover", exact: true }).click()
  const popup = page.getByRole("dialog")
  await expect(popup.getByRole("textbox", { name: "Max. width" })).toBeVisible()
  await expect.poll(async () => {
    const bounds = await popup.boundingBox()
    return Boolean(bounds && bounds.x >= 1 && bounds.x + bounds.width <= 319)
  }).toBe(true)
})
