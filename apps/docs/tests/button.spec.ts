import { expect, test } from "@playwright/test"

test("visitors can open the Button docs and copy its install command", async ({ context, page }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/installation")

  const navigation = page.getByRole("navigation", { name: "Documentation" })
  const buttonLink = navigation.getByRole("link", { name: "Button", exact: true })
  await buttonLink.click()

  await expect(page).toHaveURL(/\/button$/)
  await expect(page.getByRole("heading", { name: "Button", level: 1 })).toBeVisible()
  await expect(buttonLink).toHaveAttribute("aria-current", "page")

  const copyCommand = page
    .getByRole("region", { name: "Install Button" })
    .getByRole("button", { name: "Copy command" })
  await copyCommand.click()
  await expect(copyCommand).toHaveAttribute("title", "Copied")
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "pnpm dlx shadcn@latest add @ui-sdk/button",
  )

  const usage = page.getByRole("group", { name: "Usage preview" })
  await expect(usage.getByRole("button", { name: "Add item" })).toBeVisible()
  await expect(usage.getByRole("status")).toHaveCount(0)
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
