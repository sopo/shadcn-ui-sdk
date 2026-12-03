import { expect, test } from "@playwright/test"

test("Context Menu documents the served item with a keyboard-accessible live preview and copyable source", async ({
  context,
  page,
  request,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/combobox")
  await page.getByRole("navigation", { name: "Documentation", exact: true })
    .getByRole("link", { name: "Context Menu", exact: true }).click()
  await expect(page.getByRole("heading", { name: "Context Menu", exact: true, level: 1 })).toBeVisible()

  const preview = page.getByRole("region", { name: "Context Menu preview" })
  const trigger = preview.getByText("Right click here", { exact: true }).filter({ visible: true }).locator("..")
  await trigger.press("Shift+F10")
  await expect(page.getByRole("menuitem", { name: /^Back/ })).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(trigger).toBeFocused()

  await preview.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain('from "@/components/ui/context-menu"')

  await page.getByRole("button", { name: "Copy command" }).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe("pnpm dlx shadcn@latest add @ui-sdk/context-menu")

  const examples = page.getByRole("region", { name: "Examples", exact: true })
  await expect(examples.getByRole("heading", { name: "Submenu", exact: true })).toBeVisible()
  await expect(examples.getByRole("heading", { name: "Checkboxes", exact: true })).toBeVisible()
  await expect(page.getByRole("link", { name: "UI SDK Menu API Reference" }))
    .toHaveAttribute("href", "https://ui-sdk.dev/docs/react/components/menu#api-reference")

  const item = await request.get("/r/context-menu.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    files: expect.arrayContaining([expect.objectContaining({
      target: "@ui/context-menu.tsx",
      content: expect.stringContaining("MenuContextTrigger"),
    })]),
  })
})
