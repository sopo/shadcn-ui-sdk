import { expect, test } from "@playwright/test"

test("the Hover Card page links from the docs and provides live previews, an install command, and an API reference", async ({
  context,
  page,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/accordion")
  const navigation = page.getByRole("navigation", { name: "Documentation", exact: true })
  const link = navigation.getByRole("link", { name: "Hover Card", exact: true })
  await expect(link).toBeVisible()
  await link.click()
  await expect(page.getByRole("heading", { level: 1, name: "Hover Card" })).toBeVisible()

  const preview = page.getByRole("region", { name: "Hover Card preview" })
  await preview.getByRole("button", { name: "Hover Here" }).hover()
  await expect(preview.getByText("@nextjs", { exact: true })).toBeVisible()

  const clipboard = () => page.evaluate(() => navigator.clipboard.readText())
  await preview.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(clipboard).toContain('from "@/components/ui/hover-card"')

  const installation = page.getByRole("region", { name: "Installation" })
  await installation.getByRole("button", { name: "Copy command" }).click()
  await expect.poll(clipboard).toBe("pnpm dlx shadcn@latest add @ui-sdk/hover-card")
  await expect(page.getByRole("heading", { name: "Usage" })).toBeVisible()
  await expect(page.getByRole("heading", { name: "Sides" })).toBeVisible()
  await expect(page.getByRole("heading", { name: "RTL" })).toBeVisible()

  const api = page.getByRole("region", { name: "API Reference" })
  await expect(api.getByRole("cell", { name: "HoverCardTrigger.delay", exact: true })).toBeVisible()
  await expect(api.getByRole("cell", { name: "HoverCardContent.side", exact: true })).toBeVisible()
  await expect(api.getByRole("link", { name: "UI SDK Hover Card API Reference" }))
    .toHaveAttribute("href", "https://ui-sdk.dev/docs/react/components/hover-card#api-reference")
})
