import { expect, test } from "@playwright/test"

test("Input docs provide live examples, copyable installation, and the API reference", async ({
  context,
  page,
  request,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/installation")
  await page.getByRole("navigation", { name: "Documentation", exact: true })
    .getByRole("link", { name: "Input", exact: true }).click()
  await expect(page.getByRole("heading", { name: "Input", exact: true })).toBeVisible()

  const preview = page.getByRole("region", { name: "Input preview" })
  const username = preview.getByRole("textbox", { name: "Username" })
  await username.fill("jordan")
  await expect(username).toHaveValue("jordan")
  await preview.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain('import { Input } from "@/components/ui/input"')

  const installation = page.getByRole("region", { name: "Installation" })
  await installation.getByRole("button", { name: "Copy command" }).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe("pnpm dlx shadcn@latest add @ui-sdk/input")

  const file = page.getByRole("group", { name: "File preview" }).getByLabel("Picture")
  await expect(file).toHaveAttribute("type", "file")
  await expect(page.getByRole("group", { name: "Disabled preview" }).getByRole("textbox"))
    .toBeDisabled()
  await expect(page.getByRole("rowheader", { name: "render", exact: true })).toBeVisible()
  await expect(page.getByRole("link", { name: "UI SDK Input API Reference" }))
    .toHaveAttribute("href", "https://ui-sdk.dev/docs/react/components/input#api-reference")

  const item = await request.get("/r/input.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    name: "input",
    files: expect.arrayContaining([expect.objectContaining({ target: "@ui/input.tsx" })]),
  })
})
