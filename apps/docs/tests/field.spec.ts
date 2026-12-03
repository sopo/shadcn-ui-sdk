import { expect, test } from "@playwright/test"

test("Field docs are navigable and provide a real install command and interactive examples", async ({
  context,
  page,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/input")
  const navigation = page.getByRole("navigation", { name: "Documentation", exact: true })
  await navigation.getByRole("link", { name: "Field", exact: true }).click()
  await expect(page).toHaveURL(/\/field$/)
  await expect(page.getByRole("heading", { name: "Field", level: 1 })).toBeVisible()

  const install = page.getByRole("region", { name: "Installation" })
  await install.getByRole("button", { name: "Copy command" }).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe("pnpm dlx shadcn@latest add @ui-sdk/field")

  const preview = page.getByRole("group", { name: "Select preview" })
  await preview.getByText("Department", { exact: true }).click()
  await page.getByRole("option", { name: "Engineering" }).click()
  const trigger = preview.getByRole("combobox", { name: "Department" })
  await expect(trigger).toContainText("Engineering")
  await expect(trigger).toHaveAccessibleDescription("Select your department or area of work.")
  await expect(page.getByRole("table", { name: "Field props" })).toContainText("orientation")

  const item = await page.request.get("/r/field.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    name: "field",
    files: expect.arrayContaining([expect.objectContaining({ target: "@ui/field.tsx" })]),
  })
})
