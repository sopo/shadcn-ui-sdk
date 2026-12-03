import { expect, test } from "@playwright/test"

test("Slider is navigable and exposes live examples, install, usage, and API reference", async ({
  context,
  page,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/installation")
  const navigation = page.getByRole("navigation", { name: "Documentation", exact: true })
  await navigation.getByRole("link", { name: "Slider", exact: true }).click()
  await expect(page.getByRole("heading", { name: "Slider", exact: true })).toBeVisible()

  const clipboard = () => page.evaluate(() => navigator.clipboard.readText())
  const preview = page.getByRole("region", { name: "Slider preview" })
  const thumb = preview.getByRole("slider", { name: "Slider" })
  await expect(thumb).toHaveValue("75")
  await thumb.press("ArrowLeft")
  await expect(thumb).toHaveValue("74")
  await preview.getByRole("button", { name: "Copy code" }).click()
  await expect.poll(clipboard).toContain('from "@/components/ui/slider"')

  await page.getByRole("button", { name: "Copy command" }).click()
  await expect.poll(clipboard).toBe("pnpm dlx shadcn@latest add @ui-sdk/slider")
  await expect(page.getByRole("region", { name: "Usage" }).getByText("slider-usage.tsx")).toBeVisible()

  const range = page.getByRole("group", { name: "Range preview" })
  await expect(range.getByRole("slider")).toHaveCount(2)
  const multiple = page.getByRole("group", { name: "Multiple Thumbs preview" })
  await expect(multiple.getByRole("slider")).toHaveCount(3)

  const controlled = page.getByRole("group", { name: "Controlled preview" })
  await controlled.getByRole("slider", { name: "Slider 2" }).press("ArrowRight")
  await expect(controlled.getByText("0.3, 0.8", { exact: true })).toBeVisible()

  await expect(page.getByRole("link", { name: "UI SDK Slider API Reference" })).toHaveAttribute(
    "href",
    "https://ui-sdk.dev/docs/react/components/slider#api-reference",
  )
})
