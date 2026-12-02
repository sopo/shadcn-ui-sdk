import { expect, test } from "@playwright/test"

test("Toggle Group is navigable and serves its install command, previews, and registry item", async ({
  context,
  page,
  request,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/toggle")
  const navigation = page.getByRole("navigation", { name: "Documentation", exact: true })
  await navigation.getByRole("link", { name: "Toggle Group", exact: true }).click()
  await expect(page.getByRole("heading", { name: "Toggle Group", exact: true })).toBeVisible()

  const preview = page.getByRole("region", { name: "Toggle Group preview" })
  const bold = preview.getByRole("button", { name: "Toggle bold" })
  const italic = preview.getByRole("button", { name: "Toggle italic" })
  await bold.click()
  await italic.click()
  await expect(preview.getByRole("button", { pressed: true })).toHaveCount(2)
  await preview.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain('from "@/components/ui/toggle-group"')

  await page.getByRole("button", { name: "Copy command" }).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe("pnpm dlx shadcn@latest add @ui-sdk/toggle-group")
  await page.getByRole("region", { name: "Usage" }).getByRole("button", { name: "Copy code" }).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toContain('type="single"')

  const vertical = page.getByRole("group", { name: "Vertical preview" })
  const underline = vertical.getByRole("button", { name: "Toggle underline" })
  await vertical.getByRole("button", { name: "Toggle italic" }).press("ArrowDown")
  await expect(underline).toBeFocused()
  await expect(underline).toHaveAttribute("aria-pressed", "false")

  const groupProps = page.getByRole("table", { name: "ToggleGroup", exact: true })
  await expect(groupProps.getByRole("row", { name: /spacing.*number.*2/ })).toBeVisible()
  const itemProps = page.getByRole("table", { name: "ToggleGroupItem", exact: true })
  await expect(itemProps.getByRole("row", { name: /variant.*Inherited from ToggleGroup/ })).toBeVisible()
  await expect(itemProps.getByRole("row", { name: /size.*Inherited from ToggleGroup/ })).toBeVisible()
  await expect(page.getByRole("link", { name: "UI SDK Toggle API Reference" }))
    .toHaveAttribute("href", "https://ui-sdk.dev/docs/react/components/toggle#api-reference")
  const item = await request.get("/r/toggle-group.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    registryDependencies: ["@ui-sdk/toggle"],
    files: expect.arrayContaining([expect.objectContaining({
      target: "@ui/toggle-group.tsx",
      content: expect.stringContaining("@ui-sdk/react/toggle"),
    })]),
  })
})
