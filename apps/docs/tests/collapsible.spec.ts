import { expect, test } from "@playwright/test"

test("Collapsible is navigable and its live examples and install command are copyable", async ({
  context,
  page,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/checkbox")
  const navigation = page.getByRole("navigation", { name: "Documentation", exact: true })
  await navigation.getByRole("link", { name: "Collapsible", exact: true }).click()
  await expect(page.getByRole("heading", { name: "Collapsible", exact: true })).toBeVisible()

  const clipboard = () => page.evaluate(() => navigator.clipboard.readText())
  const preview = page.getByRole("region", { name: "Collapsible preview", exact: true })
  const demo = preview.getByRole("group", { name: "Order details" })
  const trigger = demo.getByRole("button", { name: "Toggle details" })
  await trigger.press("Space")
  await expect(demo.getByText("Shipping address")).toBeVisible()
  await preview.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(clipboard).toContain('from "@/components/ui/collapsible"')
  await expect.poll(clipboard).toContain('from "@/components/ui/button"')

  const installation = page.getByRole("region", { name: "Installation" })
  await installation.getByRole("button", { name: "Copy command" }).click()
  await expect.poll(clipboard).toBe("pnpm dlx shadcn@latest add @ui-sdk/collapsible")

  const controlled = page.getByRole("group", { name: "Controlled State preview" })
  await controlled.getByRole("button", { name: "Toggle" }).click()
  await expect(controlled.getByText("Content", { exact: true })).toBeVisible()

  const fileTree = page.getByRole("group", { name: "File Tree preview" })
  await fileTree.getByRole("button", { name: "components" }).click()
  await fileTree.getByRole("button", { name: "ui", exact: true }).click()
  await expect(fileTree.getByRole("button", { name: "button.tsx" })).toBeVisible()

  await expect(page.getByRole("link", { name: "UI SDK Collapsible API Reference" }))
    .toHaveAttribute("href", "https://ui-sdk.dev/docs/react/components/collapsible#api-reference")

  await page.setViewportSize({ width: 390, height: 844 })
  const rtl = page.getByRole("group", { name: "RTL preview" })
  await rtl.getByRole("button", { name: "Toggle details" }).click()
  for (const example of [demo, rtl]) {
    await expect.poll(() => example.evaluate((element) => element.scrollWidth))
      .toBeLessThanOrEqual(await example.evaluate((element) => element.clientWidth))
  }
})
