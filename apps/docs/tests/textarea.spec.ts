import { expect, test } from "@playwright/test"

test("Textarea docs expose editable previews, copyable installation, and the primitive reference", async ({
  context,
  page,
  request,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/installation")
  await page.getByRole("link", { name: "Textarea", exact: true }).click()
  await expect(page.getByRole("heading", { name: "Textarea", exact: true })).toBeVisible()

  const preview = page.getByRole("region", { name: "Textarea preview" })
  await preview.getByRole("textbox").fill("A draft\nwith two lines")
  await expect(preview.getByRole("textbox")).toHaveValue("A draft\nwith two lines")
  await preview.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain('from "@/components/ui/textarea"')

  const installation = page.getByRole("region", { name: "Installation" })
  await installation.getByRole("button", { name: "Copy command" }).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe("pnpm dlx shadcn@latest add @ui-sdk/textarea")

  const rtl = page.getByRole("group", { name: "RTL preview" })
  const arabic = rtl.getByRole("textbox", { name: "التعليقات" })
  await expect(arabic).toHaveCSS("direction", "rtl")
  await arabic.fill("ملاحظات")
  await rtl.getByRole("combobox", { name: "Language" }).selectOption("en")
  const english = rtl.getByRole("textbox", { name: "Feedback" })
  await expect(english).toHaveCSS("direction", "ltr")
  await expect(english).toHaveValue("ملاحظات")

  await expect(page.getByRole("link", { name: "UI SDK Textarea primitive API reference", exact: true }))
    .toHaveAttribute("href", "https://ui-sdk.dev/docs/react/components/textarea#api-reference")

  const served = await request.get("/r/textarea.json")
  expect(served.ok()).toBe(true)
  expect(await served.json()).toMatchObject({
    name: "textarea",
    files: expect.arrayContaining([expect.objectContaining({ target: "@ui/textarea.tsx" })]),
  })
})
