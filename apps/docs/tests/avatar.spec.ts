import { expect, test } from "@playwright/test"

import { avatarPortraits, avatarTestImage } from "../../../tests/avatar-portraits"

test("Avatar is navigable and has live, copyable examples", async ({ context, page }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.route(avatarPortraits, (route) => route.fulfill(avatarTestImage))
  await page.goto("/installation")
  const navigation = page.getByRole("navigation", { name: "Documentation", exact: true })
  await navigation.getByRole("link", { name: "Avatar", exact: true }).click()
  await expect(page.getByRole("heading", { name: "Avatar", level: 1 })).toBeVisible()

  const clipboard = () => page.evaluate(() => navigator.clipboard.readText())
  const preview = page.getByRole("region", { name: "Avatar preview" })
  await expect(preview.getByRole("img", { name: "@shadcn" })).toBeVisible()
  await preview.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(clipboard).toContain('from "@/components/ui/avatar"')

  const installation = page.getByRole("region", { name: "Installation" })
  await installation.getByRole("button", { name: "Copy command" }).click()
  await expect.poll(clipboard).toBe("pnpm dlx shadcn@latest add @ui-sdk/avatar")

  const fallback = page.getByRole("group", { name: "Fallback preview" })
  await expect(fallback.getByText("AL", { exact: true })).toBeVisible()

  const badge = page.getByRole("group", { name: "Badge preview", exact: true })
  await expect(badge.locator('[data-slot="avatar-badge"]')).toHaveClass(/bg-green-600/)
  const badgeIcon = page.getByRole("group", { name: "Badge with Icon preview" })
  await expect(badgeIcon.locator('[data-slot="avatar-badge"] svg')).toBeVisible()
  const group = page.getByRole("group", { name: "Group preview", exact: true })
  await expect(group.getByRole("img")).toHaveCount(3)
  const count = page.getByRole("group", { name: "Group Count preview", exact: true })
  await expect(count.getByText("+3")).toBeVisible()
  const countIcon = page.getByRole("group", { name: "Group Count with Icon preview" })
  await expect(countIcon.locator('[data-slot="avatar-group-count"] svg')).toBeVisible()

  const dropdownCode = page.getByText("avatar-dropdown.tsx", { exact: true }).locator("..")
  await dropdownCode.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(clipboard).toContain('from "@/components/ui/dropdown-menu"')

  const rtl = page.getByRole("group", { name: "RTL preview" })
  await expect(rtl.getByText("+٣")).toHaveCSS("direction", "rtl")
  await rtl.getByRole("combobox", { name: "Language" }).selectOption("en")
  await expect(rtl.getByText("+3")).toHaveCSS("direction", "ltr")

  await expect(page.getByRole("row", { name: /size.*default.*sm.*lg/ })).toBeVisible()
  await expect(page.getByRole("link", { name: "UI SDK Avatar API Reference" }))
    .toHaveAttribute("href", "https://ui-sdk.dev/docs/react/components/avatar#api-reference")
})
