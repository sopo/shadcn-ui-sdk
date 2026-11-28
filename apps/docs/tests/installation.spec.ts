import { expect, test } from "@playwright/test"

test("visitors can find the installation guide and copy the install command", async ({
  context,
  page,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/")
  await page.getByRole("link", { name: "Get Started" }).click()

  await expect(page).toHaveURL(/\/installation$/)
  await expect(page.getByRole("heading", { name: "Installation", level: 1 })).toBeVisible()
  await expect(
    page.getByRole("navigation", { name: "Documentation" })
      .getByRole("link", { name: "Installation" }),
  ).toHaveAttribute("aria-current", "page")
  await expect(
    page.getByRole("link", { name: "official shadcn/ui installation guide" }),
  ).toHaveAttribute("href", "https://ui.shadcn.com/docs/installation")

  const copyCommand = page
    .getByRole("region", { name: "Install a component" })
    .getByRole("button", { name: "Copy command" })
  await copyCommand.click()
  await expect(copyCommand).toHaveAttribute("title", "Copied")
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "pnpm dlx shadcn@latest add @ui-sdk/component-name",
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
    .getByRole("region", { name: "Install a component" })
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
