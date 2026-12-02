import { expect, test } from "@playwright/test"

test("Radio Group is navigable and exposes live previews and copyable code", async ({ context, page }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  const clipboard = () => page.evaluate(() => navigator.clipboard.readText())

  await page.goto("/installation")
  const navigation = page.getByRole("navigation", { name: "Documentation", exact: true })
  await navigation.getByRole("link", { name: "Radio Group", exact: true }).click()
  await expect(page.getByRole("heading", { name: "Radio Group", exact: true })).toBeVisible()

  const preview = page.getByRole("region", { name: "Radio Group preview" })
  const comfortable = preview.getByRole("radio", { name: "Comfortable" })
  await expect(comfortable).toBeChecked()
  const compact = preview.getByRole("radio", { name: "Compact" })
  await comfortable.press("ArrowDown")
  await expect(compact).toBeChecked()
  await expect(compact).toBeFocused()
  await preview.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(clipboard).toContain('from "@/components/ui/radio-group"')
  await expect.poll(clipboard).toContain("// pnpm dlx shadcn@latest add label")

  const installation = page.getByRole("region", { name: "Installation", exact: true })
  await installation.getByRole("button", { name: "Copy command" }).click()
  await expect.poll(clipboard).toBe("pnpm dlx shadcn@latest add @ui-sdk/radio-group")

  const usage = page.getByRole("region", { name: "Usage", exact: true })
  await usage.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(clipboard).toContain('<label htmlFor="option-one">Option One</label>')
  await expect.poll(clipboard).not.toContain('from "@/components/ui/label"')

  const choiceCard = page.getByRole("group", { name: "Choice Card preview" })
  await choiceCard.getByText("For growing businesses.").click()
  await expect(choiceCard.getByRole("radio", { name: "Pro For growing businesses." })).toBeChecked()
  const fieldset = page.getByRole("group", { name: "Subscription Plan", exact: true })
  await expect(fieldset.getByRole("radio", { name: "Monthly ($9.99/month)" })).toBeChecked()

  await expect(page.getByRole("link", { name: "UI SDK Radio API Reference" })).toHaveAttribute(
    "href",
    "https://ui-sdk.dev/docs/react/components/radio#api-reference",
  )
})
