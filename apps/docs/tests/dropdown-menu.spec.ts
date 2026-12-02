import { expect, test } from "@playwright/test"

test("Dropdown Menu documents the served item with live previews and copyable examples", async ({
  context,
  page,
  request,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/combobox")
  const navigation = page.getByRole("navigation", { name: "Documentation", exact: true })
  await navigation.getByRole("link", { name: "Dropdown Menu", exact: true }).click()
  await expect(page.getByRole("heading", { name: "Dropdown Menu", exact: true, level: 1 })).toBeVisible()

  const preview = page.getByRole("region", { name: "Dropdown Menu preview" })
  const trigger = preview.getByRole("button", { name: "Open" })
  await trigger.press("ArrowDown")
  await expect(page.getByRole("menuitem", { name: /Profile/ })).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(trigger).toBeFocused()

  await preview.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain('from "@/components/ui/dropdown-menu"')

  await page.getByRole("button", { name: "Copy command" }).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe("pnpm dlx shadcn@latest add @ui-sdk/dropdown-menu")

  const checkboxes = page.getByRole("group", { name: "Checkboxes preview", exact: true })
  await checkboxes.getByRole("button", { name: "Open" }).click()
  const panel = page.getByRole("menuitemcheckbox", { name: "Panel" })
  await expect(panel).toHaveAttribute("aria-checked", "false")
  await panel.click()
  await expect(panel).toHaveAttribute("aria-checked", "true")
  await page.keyboard.press("Escape")

  const props = page.getByRole("region", { name: "Dropdown Menu props table" })
  await expect(props.getByRole("row", { name: /variant.*destructive/ })).toBeVisible()
  await expect(page.getByRole("link", { name: "UI SDK Menu API Reference" }))
    .toHaveAttribute("href", "https://ui-sdk.dev/docs/react/components/menu#api-reference")

  const item = await request.get("/r/dropdown-menu.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    files: expect.arrayContaining([expect.objectContaining({
      target: "@ui/dropdown-menu.tsx",
      content: expect.stringContaining("@ui-sdk/react/menu"),
    })]),
  })
})
