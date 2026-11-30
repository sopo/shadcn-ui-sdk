import { expect, test } from "@playwright/test"

test("Checkbox is navigable and exposes working previews and copyable examples", async ({
  context,
  page,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/button")
  await page.getByRole("navigation", { name: "Documentation", exact: true })
    .getByRole("link", { name: "Checkbox" }).click()
  await expect(page.getByRole("heading", { name: "Checkbox", exact: true })).toBeVisible()

  const preview = page.getByRole("region", { name: "Checkbox preview" })
  const updates = preview.getByRole("checkbox", { name: "Receive product updates" })
  await expect(preview.getByRole("button", { name: "Save preferences" })).toHaveCount(0)
  await expect(updates).toHaveAccessibleDescription("Receive a monthly email about new features.")
  await updates.press("Space")
  await expect(updates).toBeChecked()

  await preview.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain('import { Checkbox } from "@/components/ui/checkbox"')

  const installation = page.getByRole("region", { name: "Installation" })
  await installation.getByRole("button", { name: "Copy command" }).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe("pnpm dlx shadcn@latest add @ui-sdk/checkbox")

  const examples = page.getByRole("region", { name: "Examples" })
  const table = examples.getByRole("table", { name: "Project members" })
  const selectAll = table.getByRole("checkbox", { name: "Select all members" })
  await expect(selectAll).toHaveAttribute("aria-checked", "mixed")
  await selectAll.click()
  await expect(selectAll).toBeChecked()

  const invalid = examples.getByRole("checkbox", { name: "Accept terms and conditions" })
  await expect(invalid).toHaveAttribute("aria-invalid", "true")

  await expect(page.getByRole("link", { name: "UI SDK Checkbox API Reference" }))
    .toHaveAttribute("href", "https://ui-sdk.dev/docs/react/components/checkbox#api-reference")
})
