import { expect, test } from "@playwright/test"

test("Accordion is navigable and its live examples and install command are copyable", async ({
  context,
  page,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/installation")
  const navigation = page.getByRole("navigation", { name: "Documentation", exact: true })
  await navigation.getByRole("link", { name: "Accordion", exact: true }).click()
  await expect(page.getByRole("heading", { name: "Accordion", exact: true })).toBeVisible()

  const clipboard = () => page.evaluate(() => navigator.clipboard.readText())
  const demo = page.getByRole("region", { name: "Accordion preview" })
  await expect(demo.getByRole("region", { name: "What are your shipping options?" })).toBeVisible()
  await demo.getByRole("button", { name: "What is your return policy?" }).press("Enter")
  await expect(demo.getByRole("region", { name: "What is your return policy?" })).toBeVisible()
  await demo.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(clipboard).toContain('from "@/components/ui/accordion"')

  const installation = page.getByRole("region", { name: "Installation" })
  await installation.getByRole("button", { name: "Copy command" }).click()
  await expect.poll(clipboard).toBe("pnpm dlx shadcn@latest add @ui-sdk/accordion")

  const multiple = page.getByRole("group", { name: "Multiple preview" })
  await multiple.getByRole("button", { name: "Privacy & Security" }).click()
  await expect(multiple.getByRole("region", { name: "Notification Settings" })).toBeVisible()
  await expect(multiple.getByRole("region", { name: "Privacy & Security" })).toBeVisible()

  await expect(page.getByRole("link", { name: "UI SDK Accordion API Reference" })).toHaveAttribute(
    "href",
    "https://ui-sdk.dev/docs/react/components/accordion#api-reference",
  )

  await page.setViewportSize({ width: 390, height: 844 })
  const rtl = page.getByRole("group", { name: "RTL preview" })
  const trigger = rtl.getByRole("button", { name: "هل يمكنني تغيير خطة الاشتراك الخاصة بي؟" })
  await trigger.press("Space")
  await expect(trigger).toHaveCSS("direction", "rtl")
  await expect(rtl.getByRole("region", { name: "هل يمكنني تغيير خطة الاشتراك الخاصة بي؟" })).toBeVisible()
  await expect.poll(() => rtl.evaluate((element) => element.scrollWidth))
    .toBeLessThanOrEqual(await rtl.evaluate((element) => element.clientWidth))
})
