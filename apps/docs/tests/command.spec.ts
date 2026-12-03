import { expect, test } from "@playwright/test"

test("the Command Docs Page is navigable and its generated preview filters commands", async ({ context, page }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/installation")
  const navigation = page.getByRole("navigation", { name: "Documentation", exact: true })
  const link = navigation.getByRole("link", { name: "Command", exact: true })
  await link.click()

  await expect(page.getByRole("heading", { name: "Command", level: 1 })).toBeVisible()
  await expect(link).toHaveAttribute("aria-current", "page")
  const installation = page.getByRole("region", { name: "Installation", exact: true })
  await installation.getByRole("button", { name: "Copy command" }).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe("pnpm dlx shadcn@latest add @ui-sdk/command")

  const preview = page.getByRole("region", { name: "Command preview" })
  const input = preview.getByRole("combobox", { name: "Type a command or search..." })
  await input.fill("billing")
  const list = preview.getByRole("listbox")
  await expect(list.getByRole("option")).toHaveText(["Billing⌘B"])
  await input.fill("not-found")
  await expect(list.getByRole("status")).toHaveText("No results found.")

  const api = page.getByRole("region", { name: "API Reference", exact: true })
  await expect(api.getByRole("table", { name: "Command props" })).toBeVisible()
  await expect(api.getByRole("link", { name: "UI SDK Command API Reference" })).toBeVisible()
})
