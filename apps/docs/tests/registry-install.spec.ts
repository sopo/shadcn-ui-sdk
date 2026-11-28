import { expect, test } from "@playwright/test"

import { withInstalledButton } from "../../../tests/consumer"

test("the stock shadcn CLI installs Button from the production Docs Site into Vite", async ({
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

  await withInstalledButton(namespace, async ({ url }) => {
    await page.goto(url)
    await page.getByRole("button", { name: "Count activation" }).click()
    await expect(page.getByText("Activations: 1")).toBeVisible()
  })
})
