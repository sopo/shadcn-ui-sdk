import { expect, test } from "@playwright/test"

test("Tabs is navigable and publishes its install command, examples, and registry source", async ({
  context,
  page,
  request,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/switch")
  const navigation = page.getByRole("navigation", { name: "Documentation", exact: true })
  await navigation.getByRole("link", { name: "Tabs", exact: true }).click()
  await expect(page).toHaveTitle("Tabs | shadcn UI SDK")

  const preview = page.getByRole("region", { name: "Tabs preview" })
  await preview.getByRole("tab", { name: "Overview" }).press("ArrowRight")
  const analytics = preview.getByRole("tab", { name: "Analytics" })
  await expect(analytics).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(preview.getByRole("tabpanel", { name: "Analytics" })).toBeVisible()

  const clipboard = () => page.evaluate(() => navigator.clipboard.readText())
  await preview.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(clipboard).toContain('from "@/components/ui/tabs"')
  await expect.poll(clipboard).toContain("pnpm dlx shadcn@latest add card")

  await page.getByRole("button", { name: "Copy command" }).click()
  await expect.poll(clipboard).toBe("pnpm dlx shadcn@latest add @ui-sdk/tabs")
  await page.getByRole("region", { name: "Usage" }).getByRole("button", { name: "Copy code" }).click()
  await expect.poll(clipboard).toContain('<TabsContent value="password">')

  const vertical = page.getByRole("group", { name: "Vertical preview" })
  await vertical.getByRole("tab", { name: "Account" }).press("ArrowDown")
  await expect(vertical.getByRole("tab", { name: "Password" })).toBeFocused()

  const props = page.getByRole("table", { name: "Tabs props" })
  await expect(props.getByRole("row", { name: /TabsList.variant.*"default".*"line".*"default"/ })).toBeVisible()
  await expect(page.getByRole("link", { name: "UI SDK Tabs API Reference" }))
    .toHaveAttribute("href", "https://ui-sdk.dev/docs/react/components/tabs#api-reference")

  const item = await request.get("/r/tabs.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    name: "tabs",
    files: expect.arrayContaining([expect.objectContaining({
      target: "@ui/tabs.tsx",
      content: expect.stringContaining("@ui-sdk/react/tabs"),
    })]),
  })
})

test("Tabs previews fit within the page and the RTL preview padding at 320 pixels", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.goto("/tabs")
  await page.evaluate(() => document.fonts.ready)

  await expect(page.getByRole("region", { name: "Tabs preview" }).getByRole("tablist")).toBeVisible()
  const pageOverflows = await page.evaluate(() =>
    document.documentElement.scrollWidth > document.documentElement.clientWidth,
  )
  expect.soft(pageOverflows).toBe(false)

  const rtl = page.getByRole("group", { name: "RTL preview" })
  const fits = () => rtl.evaluate((shell) => {
    const list = shell.querySelector('[role="tablist"]')?.getBoundingClientRect()
    const bounds = shell.getBoundingClientRect()
    const { paddingLeft, paddingRight } = getComputedStyle(shell)
    return list !== undefined &&
      list.left >= bounds.left + parseFloat(paddingLeft) - 1 &&
      list.right <= bounds.right - parseFloat(paddingRight) + 1
  })

  await expect.soft(await fits()).toBe(true)
  await rtl.getByRole("combobox", { name: "Language" }).selectOption("en")
  await expect.poll(fits).toBe(true)
})
