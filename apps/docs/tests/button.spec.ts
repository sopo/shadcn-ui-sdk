import { expect, test } from "@playwright/test"

test("visitors can preview, install, and look up the Button API", async ({
  context,
  page,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/installation")

  const navigation = page.getByRole("navigation", { name: "Documentation" })
  const buttonLink = navigation.getByRole("link", { name: "Button", exact: true })
  await buttonLink.click()

  await expect(page).toHaveURL(/\/button$/)
  await expect(page.getByRole("heading", { name: "Button", level: 1 })).toBeVisible()
  await expect(buttonLink).toHaveAttribute("aria-current", "page")

  const article = page.getByRole("article")
  const sections = article.locator(":scope > section")
  await expect(article.getByRole("heading", { level: 2 })).toHaveText([
    "Installation",
    "Usage",
    "Examples",
    "API Reference",
  ])

  const preview = sections.nth(0)
  await expect(preview).toHaveAccessibleName("Button preview")
  await expect(preview.getByRole("button", { name: "Add item" })).toBeVisible()
  const copyPreview = preview.getByRole("button", { name: "Copy code" })
  await copyPreview.click()
  await expect(copyPreview).toHaveAttribute("title", "Copied")
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    'import { Button } from "@/components/ui/button"',
  )

  const installation = sections.nth(1)
  await expect(installation).toHaveAccessibleName("Installation")
  const copyCommand = installation.getByRole("button", { name: "Copy command" })
  await copyCommand.click()
  await expect(copyCommand).toHaveAttribute("title", "Copied")
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "pnpm dlx shadcn@latest add @ui-sdk/button",
  )

  const usage = sections.nth(2)
  await expect(usage).toHaveAccessibleName("Usage")
  const copyUsage = usage.getByRole("button", { name: "Copy code" })
  await copyUsage.click()
  await expect(copyUsage).toHaveAttribute("title", "Copied")
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    "<Button>Save</Button>",
  )

  const api = article.getByRole("region", { name: "API Reference" })
  const props = api.getByRole("table", { name: "Button props" })
  await expect(props.getByRole("columnheader")).toHaveText([
    "Prop",
    "Type",
    "Default",
  ])
  await expect(props.getByRole("rowheader")).toHaveText(["variant", "size"])
  await expect(
    api.getByRole("link", { name: "UI SDK Button API Reference" }),
  ).toHaveAttribute(
    "href",
    "https://ui-sdk.dev/docs/react/components/button#api-reference",
  )
})

test("the save preview becomes pending and can run again after saving", async ({
  page,
}) => {
  await page.goto("/button")

  const preview = page.getByRole("group", { name: "Pending preview" })
  const save = preview.getByRole("button", { name: "Save changes" })
  const saving = preview.getByText("Saving…", { exact: true })
  await expect(save).toBeEnabled()
  await save.click()

  await expect(save).toHaveAttribute("aria-busy", "true")
  await expect(save).toBeDisabled()
  await expect(save).toBeFocused()
  await expect(saving).toBeVisible()

  await expect(save).toBeEnabled()
  await expect(save).not.toHaveAttribute("aria-busy", "true")
  await expect(saving).toBeHidden()

  await save.press("Enter")
  await expect(save).toHaveAttribute("aria-busy", "true")
})

test("the Button opens and dismisses a shadcn dropdown with the keyboard", async ({
  page,
}) => {
  await page.goto("/button")

  const trigger = page.getByRole("button", { name: "Open menu" })
  await expect(trigger).toBeVisible()
  await trigger.press("Enter")

  const profile = page.getByRole("menuitem", { name: "Profile" })
  await expect(profile).toBeFocused()
  await page.keyboard.press("Escape")

  await expect(page.getByRole("menu")).toBeHidden()
  await expect(trigger).toBeFocused()
})
