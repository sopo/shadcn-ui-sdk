import { expect, test } from "@playwright/test"

test("visitors can find the installation guide and copy the install command", async ({
  context,
  page,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/installation")
  await expect(page.getByRole("heading", { name: "Installation", level: 1 })).toBeVisible()
  await expect(page.getByRole("link", { name: "shadcn/ui installation guide" })).toHaveAttribute(
    "href",
    "https://ui.shadcn.com/docs/installation",
  )

  const copyCommand = page
    .getByRole("region", { name: "Set up shadcn/ui" })
    .getByRole("button", { name: "Copy command" })
  await copyCommand.click()
  await expect(copyCommand).toHaveAttribute("title", "Copied")
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "pnpm dlx shadcn@latest init --base ui-sdk",
  )
})

test("a delayed clipboard failure does not replace newer copy feedback", async ({
  page,
}) => {
  await page.addInitScript(() => {
    let writes = 0
    Object.defineProperty(navigator.clipboard, "writeText", {
      value: () => {
        writes += 1
        if (writes > 1) return Promise.resolve()

        return new Promise<void>((_, reject) => {
          window.addEventListener(
            "reject-first-clipboard-write",
            () => reject(new Error("Clipboard unavailable")),
            { once: true },
          )
        })
      },
    })
  })
  await page.goto("/installation")
  const copyCommand = page
    .getByRole("region", { name: "Set up shadcn/ui" })
    .getByRole("button", { name: "Copy command" })

  await copyCommand.click()
  await copyCommand.press("Enter")
  await expect(copyCommand).toHaveAttribute("title", "Copied")

  await page.evaluate(async () => {
    window.dispatchEvent(new Event("reject-first-clipboard-write"))
    await new Promise(requestAnimationFrame)
  })
  await expect(copyCommand).toHaveAttribute("title", "Copied")
})

test("the guide copies a registry URL for the site serving it", async ({ context, page }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/installation")
  const template = new URL(page.url()).origin + "/r/{name}.json"
  await expect(page.getByText(template, { exact: false })).toBeVisible()
  await page.getByRole("button", { name: "Copy configuration" }).click()
  await expect(page.getByRole("button", { name: "Copy configuration" })).toHaveAttribute("title", "Copied")
  const clipboard = await page.evaluate(() => navigator.clipboard.readText())
  expect(JSON.parse(clipboard)).toEqual({ registries: { "@ui-sdk": template } })
})
