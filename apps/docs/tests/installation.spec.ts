import { expect, test } from "@playwright/test"

test("visitors can find the installation guide and copy the install command", async ({
  context,
  page,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/")

  const installation = page
    .getByRole("navigation", { name: "Documentation" })
    .getByRole("link", { name: "Installation" })
  await installation.click()
  await expect(installation).toHaveAttribute("aria-current", "page")
  await expect(page).toHaveURL(/\/installation$/)
  await expect(page.getByRole("heading", { name: "Installation", level: 1 })).toBeVisible()

  const copyCommand = page
    .getByRole("region", { name: "Install Button" })
    .getByRole("button", { name: "Copy command" })
  await copyCommand.click()
  await expect(copyCommand).toHaveAttribute("title", "Copied")
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "npx shadcn@latest add @ui-sdk/button",
  )
})
