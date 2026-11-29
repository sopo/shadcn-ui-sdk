import { expect, test } from "@playwright/test"

test("the desktop outline links to sections and tracks reading position", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/button")

  const outline = page.getByRole("navigation", { name: "On This Page" })
  const activeLink = outline.locator('[aria-current="location"]')
  await expect(activeLink).toHaveCount(0)
  await expect(outline.getByRole("link")).toHaveText([
    "Installation", "Usage", "Examples", "Variants", "Sizes", "Styled link",
    "Dropdown trigger", "Disabled", "Pending", "API Reference",
  ])
  await expect(outline.locator("ul ul").getByRole("link")).toHaveCount(6)

  const installation = page.getByRole("heading", { level: 2, name: "Installation" })
  await outline.getByRole("link", { name: "Installation" }).click()
  await expect(page).toHaveURL(/\/button#install-button$/)
  await expect(activeLink).toHaveText("Installation")
  await expect(installation).toBeInViewport()
  const header = page.getByRole("banner")
  await expect.poll(async () => {
    const [rail, banner] = await Promise.all([outline.boundingBox(), header.boundingBox()])
    return rail && banner ? rail.y - (banner.y + banner.height) : -1
  }).toBe(1)
  await page.goBack()
  await expect(page).toHaveURL(/\/button$/)
  await expect(activeLink).toHaveCount(0)
  await page.goForward()
  await expect(page).toHaveURL(/\/button#install-button$/)
  await expect(activeLink).toHaveText("Installation")

  const pending = page.getByRole("heading", { level: 3, name: "Pending" })
  await pending.evaluate((heading) => heading.scrollIntoView())
  await expect(activeLink).toHaveText("Pending")
  await expect(page).toHaveURL(/\/button#install-button$/)
  await expect(outline).toBeInViewport()

  await page.setViewportSize({ width: 1440, height: 1200 })
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
  await expect(activeLink).toHaveText("API Reference")
})

test("all outline links are reachable in a short desktop window", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 360 })
  await page.goto("/button")

  const links = page.getByRole("navigation", { name: "On This Page" }).getByRole("link")
  await expect(links.last()).not.toBeInViewport()
  await links.first().focus()
  for (const link of (await links.all()).slice(1)) {
    await page.keyboard.press("Tab")
    await expect(link).toBeFocused()
  }
  await expect(links.last()).toBeInViewport()
})

test("Installation shows the desktop outline and supports mobile deep links", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/installation")

  const outline = page.getByRole("navigation", { name: "On This Page" })
  await expect(outline.getByRole("link")).toHaveText([
    "Prerequisites", "Configure the namespace", "Install a component",
  ])

  await page.setViewportSize({ width: 1279, height: 900 })
  await expect(outline).toBeHidden()

  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/installation#install-component")
  await expect(outline).toBeHidden()
  await expect(page.getByText("On This Page", { exact: true })).toBeHidden()
  const installation = page.getByRole("heading", { name: "Install a component" })
  await expect(installation).toBeInViewport()
  const header = page.getByRole("banner")
  await expect.poll(async () => {
    const [target, banner] = await Promise.all([installation.boundingBox(), header.boundingBox()])
    return target && banner ? target.y - (banner.y + banner.height) : -1
  }).toBeGreaterThanOrEqual(0)
})
