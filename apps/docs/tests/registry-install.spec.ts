import { expect, test } from "@playwright/test"

import { withInstalledComponents } from "../../../tests/consumer"

test("the stock shadcn CLI installs registry components from the production Docs Site into Vite", async ({
  context,
  page,
}) => {
  test.setTimeout(120_000)

  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/installation")

  const copyConfig = page.getByRole("button", { name: "Copy code" })
  await copyConfig.click()
  await expect(copyConfig).toHaveAttribute("title", "Copied")
  const { registries } = JSON.parse(await page.evaluate(() => navigator.clipboard.readText()))
  const namespace = registries["@ui-sdk"]
  expect(namespace).toBe(new URL(page.url()).origin + "/r/{name}.json")

  await withInstalledComponents(namespace, async ({ url }) => {
    await page.goto(url)
    await page.getByRole("button", { name: "Count activation" }).click()
    await expect(page.getByText("Activations: 1")).toBeVisible()
    const checkbox = page.getByRole("checkbox", { name: "Receive product updates" })
    await checkbox.click()
    await expect(checkbox).toBeChecked()
    await page.goto(new URL("/accordion", url).href)
    const shipping = page.getByRole("region", { name: "Shipping and returns" })
    await shipping.getByRole("button", { name: "What is your return policy?" }).press("Space")
    await expect(shipping.getByRole("region", { name: "What is your return policy?" })).toBeVisible()
    await page.goto(new URL("/alert-dialog", url).href)
    const confirmation = page.getByRole("region", { name: "Default" })
    await confirmation.getByRole("button", { name: "Show Dialog" }).press("Enter")
    const alertDialog = page.getByRole("alertdialog", { name: "Are you absolutely sure?" })
    await expect(alertDialog.getByRole("button", { name: "Cancel" })).toBeFocused()
    await page.goto(new URL("/avatar", url).href, { waitUntil: "domcontentloaded" })
    const fallback = page.getByRole("region", { name: "Fallback" })
    await expect(fallback.getByText("AL", { exact: true })).toBeVisible()
    await page.goto(new URL("/collapsible", url).href)
    const order = page.getByRole("region", { name: "Order details" })
    await order.getByRole("button", { name: "Toggle details" }).press("Enter")
    await expect(order.getByText("Shipping address")).toBeVisible()
    await page.goto(new URL("/combobox", url).href)
    const combobox = page.getByRole("region", { name: "Auto Highlight" }).getByRole("combobox")
    await combobox.fill("astro")
    await combobox.press("Enter")
    await expect(combobox).toHaveValue("Astro")
    await page.goto(new URL("/separator", url).href)
    const vertical = page.getByRole("region", { name: "Vertical" })
    await expect(vertical.getByRole("separator")).toHaveCount(2)
    await expect(vertical.getByRole("separator").first()).toHaveCSS("width", "1px")
    await page.goto(new URL("/switch", url).href)
    const toggle = page.getByRole("switch", { name: "Airplane Mode" })
    await toggle.press("Space")
    await expect(toggle).toBeChecked()
    await page.goto(new URL("/toggle", url).href)
    const bookmark = page.getByRole("button", { name: "Favorite" })
    await expect(bookmark).toHaveAttribute("aria-pressed", "true")
    await bookmark.press("Space")
    await expect(bookmark).toHaveAttribute("aria-pressed", "false")
    await page.goto(new URL("/tooltip", url).href)
    const tooltipTrigger = page.getByRole("button", { name: "Hover", exact: true })
    await expect(tooltipTrigger).toHaveAccessibleDescription("Add to library")
    await tooltipTrigger.hover()
    await expect(page.getByRole("tooltip", { name: "Add to library" })).toBeVisible()
  })
})
