import { expect, test } from "@playwright/test"

test("Toast is discoverable and its generated preview responds to the documented action", async ({
  context, page, request,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/installation")
  const navigation = page.getByRole("navigation", { name: "Documentation", exact: true })
  await navigation.getByRole("link", { name: "Toast", exact: true }).click()
  await expect(page).toHaveURL("/toast")
  await expect(page.getByRole("heading", { level: 1, name: "Toast" })).toBeVisible()

  const preview = page.getByRole("region", { name: "Toast preview", exact: true })
  await preview.getByRole("button", { name: "Show Toast", exact: true }).click()
  const viewport = page.getByRole("region", { name: "Notifications" })
  await expect(viewport.getByText("Event created", { exact: true })).toBeVisible()
  await viewport.getByRole("button", { name: "Undo" }).click()
  await expect(viewport).toBeHidden()

  const installation = page.getByRole("region", { name: "Installation", exact: true })
  await installation.getByRole("button", { name: "Copy command" }).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe("pnpm dlx shadcn@latest add @ui-sdk/toast")
  await expect(page.getByRole("heading", { name: "API Reference", exact: true })).toBeVisible()

  const registry = await request.get("/r/toast.json")
  expect(registry.ok()).toBe(true)
  expect(await registry.json()).toMatchObject({
    files: expect.arrayContaining([expect.objectContaining({
      target: "@ui/toast.tsx",
      content: expect.stringContaining("@ui-sdk/react/toast"),
    })]),
  })
})

test("Toast usage provides separate copyable layout and client examples", async ({ context, page }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/toast")

  const usage = page.getByRole("region", { name: "Usage", exact: true })
  await expect(usage.getByLabel("app/layout.tsx")).toBeVisible()
  const copyButtons = usage.getByRole("button", { name: "Copy code" })
  await expect(copyButtons).toHaveCount(2)

  await copyButtons.first().click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toContain("<Toaster />")
  await copyButtons.last().click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain('import { toast } from "@/components/ui/toast"')
})
