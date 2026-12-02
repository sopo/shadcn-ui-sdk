import { expect, test } from "@playwright/test"

test("visitors can find Trace, try the live preview, and copy its source and install command", async ({
  context,
  page,
  request,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/installation")
  const navigation = page.getByRole("navigation", { name: "Documentation", exact: true })
  await navigation.getByRole("link", { name: "Trace", exact: true }).click()
  await expect(page).toHaveTitle("Trace | shadcn UI SDK")

  const preview = page.getByRole("region", { name: "Trace preview" })
  const livePreview = preview.getByRole("group", { name: "Collapsible preview" })
  const trigger = livePreview.getByRole("button", { name: "Ran node --version" })
  await trigger.press("Enter")
  await expect(livePreview.getByText(/v24\.18\.0/)).toBeVisible()

  const clipboard = () => page.evaluate(() => navigator.clipboard.readText())
  await preview.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(clipboard).toContain('from "@/components/ui/trace"')
  await expect.poll(clipboard).toContain('from "@/components/ui/code-block"')
  await page.getByRole("button", { name: "Copy command" }).click()
  await expect.poll(clipboard).toBe("pnpm dlx shadcn@latest add @ui-sdk/trace")

  const api = page.getByRole("region", { name: "API Reference" })
  await expect(api.getByRole("row", { name: /TraceLine.status/ })).toBeVisible()
  await expect(api.getByRole("link", { name: "UI SDK Collapsible API Reference" })).toBeVisible()

  const item = await request.get("/r/trace.json")
  expect(item.status()).toBe(200)
  expect(await item.json()).toMatchObject({
    name: "trace",
    files: expect.arrayContaining([expect.objectContaining({
      target: "@ui/trace.tsx",
      content: expect.stringContaining("@ui-sdk/react/collapsible"),
    })]),
  })
})
