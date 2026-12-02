import { expect, test } from "@playwright/test"

test("Toggle is navigable and publishes live examples and a copyable install command", async ({
  context,
  page,
  request,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/switch")
  const navigation = page.getByRole("navigation", { name: "Documentation", exact: true })
  await navigation.getByRole("link", { name: "Toggle", exact: true }).click()
  await expect(page.getByRole("heading", { name: "Toggle", exact: true })).toBeVisible()

  const preview = page.getByRole("region", { name: "Toggle preview" })
  const bookmark = preview.getByRole("button", { name: "Toggle bookmark" })
  const icon = bookmark.locator("svg")
  await expect(icon).toHaveCSS("fill", "none")
  await bookmark.click()
  await expect(bookmark).toHaveAttribute("aria-pressed", "true")
  await expect(icon).not.toHaveCSS("fill", "none")
  await preview.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain('from "@/components/ui/toggle"')

  await page.getByRole("button", { name: "Copy command" }).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe("pnpm dlx shadcn@latest add @ui-sdk/toggle")

  const outline = page.getByRole("group", { name: "Outline preview" })
  const bold = outline.getByRole("button", { name: "Toggle bold" })
  await bold.press("Space")
  await expect(bold).toHaveAttribute("aria-pressed", "true")

  await expect(page.getByRole("row", { name: /variant.*outline/ })).toBeVisible()
  await expect(page.getByRole("row", { name: /size.*sm.*lg/ })).toBeVisible()
  await expect(page.getByRole("link", { name: "UI SDK Toggle API Reference" }))
    .toHaveAttribute("href", "https://ui-sdk.dev/docs/react/components/toggle#api-reference")

  const item = await request.get("/r/toggle.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    files: expect.arrayContaining([expect.objectContaining({
      target: "@ui/toggle.tsx",
      content: expect.stringContaining("@ui-sdk/react/toggle"),
    })]),
  })
})

test("the Toggle RTL example uses the selected language for its accessible name", async ({ page }) => {
  await page.goto("/toggle")
  const rtl = page.getByRole("group", { name: "RTL preview" })
  const translated = rtl.getByRole("button")
  const language = rtl.getByRole("combobox", { name: "Language" })

  await expect(translated).toHaveAccessibleName("إشارة مرجعية")
  await expect(translated).toHaveCSS("direction", "rtl")
  await language.selectOption("he")
  await expect(translated).toHaveAccessibleName("סימנייה")
  await expect(translated).toHaveCSS("direction", "rtl")
  await language.selectOption("en")
  await expect(translated).toHaveAccessibleName("Bookmark")
  await expect(translated).toHaveCSS("direction", "ltr")
})
