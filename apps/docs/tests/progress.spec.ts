import { expect, test } from "@playwright/test"

test("Progress is navigable and publishes its live previews and install command", async ({
  context,
  page,
  request,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/installation")
  const navigation = page.getByRole("navigation", { name: "Documentation", exact: true })
  await navigation.getByRole("link", { name: "Progress", exact: true }).click()
  await expect(page).toHaveTitle("Progress | shadcn UI SDK")

  const preview = page.getByRole("region", { name: "Progress preview" })
  await expect(preview.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "66")
  const labeled = page.getByRole("group", { name: "Label preview" })
  await expect(labeled.getByRole("progressbar", { name: "Upload progress" }).getByText("56%")).toBeVisible()
  const rtl = page.getByRole("group", { name: "RTL preview" })
  await expect(rtl.getByRole("progressbar", { name: "تقدم الرفع" }).getByText("٥٦%")).toBeVisible()

  const clipboard = () => page.evaluate(() => navigator.clipboard.readText())
  await preview.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(clipboard).toContain('from "@/components/ui/progress"')
  await page.getByRole("button", { name: "Copy command" }).click()
  await expect.poll(clipboard).toBe("pnpm dlx shadcn@latest add @ui-sdk/progress")
  await expect(page.getByRole("link", { name: "UI SDK Progress API Reference" }))
    .toHaveAttribute("href", "https://ui-sdk.dev/docs/react/components/progress#api-reference")

  const item = await request.get("/r/progress.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    name: "progress",
    files: expect.arrayContaining([expect.objectContaining({
      target: "@ui/progress.tsx",
      content: expect.stringContaining("@ui-sdk/react/progress"),
    })]),
  })
})

test("the published controlled example follows the stock slider", async ({ page }) => {
  await page.goto("/progress")
  const preview = page.getByRole("group", { name: "Controlled preview" })
  const progress = preview.getByRole("progressbar")
  await expect(progress).toHaveAttribute("aria-valuenow", "50")
  await preview.getByRole("slider").first().press("ArrowRight")
  await expect(progress).toHaveAttribute("aria-valuenow", "51")
})

test("the File Upload List example copies its dependency commands", async ({ context, page }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/progress")

  const example = page.getByRole("heading", { name: "File Upload List", level: 3 }).locator("..")
  await example.getByRole("button", { name: "Copy code" }).click()

  const clipboard = () => page.evaluate(() => navigator.clipboard.readText())
  await expect.poll(clipboard).toContain("// pnpm dlx shadcn@latest add item")
  await expect.poll(clipboard).toContain("// pnpm add lucide-react")
})
