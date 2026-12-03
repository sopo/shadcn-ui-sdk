import { expect, test } from "@playwright/test"

test("Label has a navigable Docs Page with interactive examples and copyable commands", async ({ context, page }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/input")
  const navigation = page.getByRole("navigation", { name: "Documentation", exact: true })
  const link = navigation.getByRole("link", { name: "Label", exact: true })
  await expect(link).toBeVisible()
  await link.click()
  await expect(page.getByRole("heading", { name: "Label", exact: true })).toBeVisible()

  const clipboard = () => page.evaluate(() => navigator.clipboard.readText())
  const preview = page.getByRole("region", { name: "Label preview" })
  const checkbox = preview.getByRole("checkbox", { name: "Accept terms and conditions" })
  await expect(checkbox).not.toBeChecked()
  await preview.locator("label").filter({ hasText: /^Accept terms and conditions$/ }).click()
  await expect(checkbox).toBeChecked()
  await preview.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(clipboard).toContain('from "@/components/ui/label"')

  const installation = page.getByRole("region", { name: "Installation" })
  await installation.getByRole("button", { name: "Copy command" }).click()
  await expect.poll(clipboard).toBe("pnpm dlx shadcn@latest add @ui-sdk/label")

  const input = page.getByRole("group", { name: "With Input preview" })
  await input.getByText("Username", { exact: true }).click()
  await expect(input.getByRole("textbox", { name: "Username" })).toBeFocused()
  await expect(page.getByRole("link", { name: "Native label attributes" }))
    .toHaveAttribute("href", "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label#attributes")
  await expect(page.getByRole("link", { name: "UI SDK Label accessibility and behavior" }))
    .toHaveAttribute("href", "https://ui-sdk.dev/docs/react/components/label#accessibility")
})

test("Label in Field has a working preview and copyable reference JSX", async ({ context, page }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/label")

  const example = page.getByRole("heading", { name: "Label in Field", level: 3 }).locator("..")
  const preview = example.getByRole("group", { name: "Label in Field preview" })
  await preview.getByText("Your email address", { exact: true }).click()
  await expect(preview.getByRole("textbox", { name: "Your email address" })).toBeFocused()
  await example.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toContain(
    '<FieldLabel htmlFor="email">Your email address</FieldLabel>\n      <Input id="email" />',
  )
})

test.describe("server-rendered Label", () => {
  test.use({ javaScriptEnabled: false })

  test("a native label names and focuses its associated input without JavaScript", async ({ page }) => {
    await page.goto("/label")
    const preview = page.getByRole("group", { name: "With Input preview" })
    const label = preview.locator("label").filter({ hasText: /^Username$/ })
    await label.click()
    await expect(preview.getByRole("textbox", { name: "Username" })).toBeFocused()
  })
})
