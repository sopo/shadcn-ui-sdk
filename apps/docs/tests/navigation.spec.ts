import { expect, test } from "@playwright/test"

test("the site header leads back to the Gallery from Type Foundry", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await page.goto("/gallery")
  await page.getByRole("link", { name: "Type Foundry", exact: true }).click()
  await expect(page.getByRole("heading", { level: 1, name: "Type Foundry" })).toBeVisible()
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Gallery" }).click()
  await expect(page).toHaveURL("/gallery")
})

test("the homepage leads to Blocks, Gallery and installation", async ({ page }) => {
  await page.goto("/")
  await expect(page).toHaveTitle("shadcn UI SDK")

  await page.getByRole("link", { name: "Browse Blocks" }).press("Enter")
  await expect(page).toHaveURL("/blocks")
  await expect(page.getByRole("heading", { level: 1, name: "Blocks" })).toBeVisible()

  const nav = page.getByRole("navigation", { name: "Main" })
  await expect(nav.getByRole("link", { name: "Blocks" })).toHaveAttribute("aria-current", "page")
  await nav.getByRole("link", { name: "Gallery" }).click()
  await expect(page).toHaveURL("/gallery")
  await expect(page.getByRole("heading", { level: 1, name: "Gallery" })).toBeVisible()

  await nav.getByRole("link", { name: "Installation" }).click()
  await expect(page).toHaveTitle("Installation | shadcn UI SDK")
})

test("both catalogs are reachable on a narrow viewport", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await page.goto("/")
  const nav = page.getByRole("navigation", { name: "Main" })

  for (const name of ["Blocks", "Gallery"]) {
    const link = nav.getByRole("link", { name })
    await link.click()
    await expect(link).toHaveAttribute("aria-current", "page")
    await expect(page.getByRole("heading", { level: 1, name })).toBeVisible()
    const viewportFits = await page.evaluate(() => (
      document.documentElement.scrollWidth <= window.innerWidth
    ))
    expect(viewportFits).toBe(true)
  }
})
