import { expect, test } from "@playwright/test"

test("the Combobox docs can be reached from navigation and demonstrate the served component", async ({ context, page }) => {
  await page.goto("/installation")
  const navigation = page.getByRole("navigation", { name: "Documentation", exact: true })
  await navigation.getByRole("link", { name: "Combobox", exact: true }).click()
  await expect(page).toHaveURL(/\/combobox$/)
  await expect(page.getByRole("heading", { name: "Combobox", level: 1 })).toBeVisible()
  await expect(navigation.getByRole("link", { name: "Combobox", exact: true })).toHaveAttribute("aria-current", "page")

  const preview = page.getByRole("region", { name: "Combobox preview" })
  const input = preview.getByRole("combobox")
  await input.fill("svelte")
  await input.press("ArrowDown")
  await input.press("Enter")
  await expect(input).toHaveValue("SvelteKit")

  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await preview.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toContain(
    'from "@/components/ui/combobox"',
  )
  const installation = page.getByRole("region", { name: "Installation", exact: true })
  await installation.getByRole("button", { name: "Copy command" }).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toContain(
    "pnpm dlx shadcn@latest add @ui-sdk/combobox",
  )
  for (const [title, companion] of [["Custom Items", "item"], ["RTL", "field"]]) {
    const example = page.getByRole("heading", { name: title, level: 3 }).locator("..")
    await example.getByRole("button", { name: "Copy command" }).click()
    await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(
      `pnpm dlx shadcn@latest add ${companion}`,
    )
  }
  const api = page.getByRole("region", { name: "Combobox props table" })
  await expect(api.getByRole("rowheader", { name: "ComboboxInput · children" })).toBeVisible()
  await expect(api.getByRole("rowheader", { name: "ComboboxChip · value" })).toBeVisible()
  await expect(page.getByRole("link", { name: "UI SDK Combobox API Reference" })).toHaveAttribute(
    "href", "https://ui-sdk.dev/docs/react/components/combobox#api-reference",
  )
})
