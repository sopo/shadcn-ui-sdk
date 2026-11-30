import { expect, test } from "@playwright/test"

test("the homepage showcases the registry and links to the component docs", async ({ page }) => {
  await page.goto("/")
  await expect(page).toHaveTitle("shadcn UI SDK")
  await expect(page.getByRole("heading", {
    level: 1,
    name: "shadcn, built on UI SDK",
    exact: true,
  })).toBeVisible()

  const components = page.getByRole("region", { name: "Components" })
  await components.getByRole("link", { name: "View Button" }).press("Enter")
  await expect(page).toHaveURL(/\/button$/)
  await page.getByRole("link", { name: "shadcn UI SDK" }).click()
  await expect(page).toHaveURL("/")
})

test("Installation is the docs entry point and is reachable from the mobile menu", async ({
  page,
}) => {
  await page.goto("/")
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Docs" }).click()
  await expect(page).toHaveURL(/\/installation$/)
  await expect(page).toHaveTitle("Installation | shadcn UI SDK")

  const navigation = page.getByRole("navigation", { name: "Documentation" })
  await expect(navigation.getByRole("link", { name: "Installation" })).toHaveAttribute("aria-current", "page")
  await expect(navigation.getByRole("link", { name: "Introduction" })).toHaveCount(0)
  await expect(navigation.getByRole("link", { name: "Accordion" })).toHaveCount(0)
  for (const link of await navigation.getByRole("link").all()) {
    const href = await link.getAttribute("href")
    expect(href).toBeTruthy()
    expect((await page.request.get(href!)).ok(), href!).toBe(true)
  }

  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/")
  await page.getByRole("button", { name: "Menu" }).click()
  const menu = page.getByRole("dialog", { name: "Documentation menu" })
  await menu.getByRole("link", { name: "Installation" }).click()
  await expect(menu).toBeHidden()
  await expect(page).toHaveURL(/\/installation$/)
})

test("visitors can move between adjacent docs pages", async ({ page }) => {
  await page.goto("/installation")
  const pagination = page.getByRole("navigation", { name: "Documentation pagination" })

  await expect(pagination.getByRole("link")).toHaveCount(1)
  await pagination.getByRole("link", { name: "Next Button" }).click()
  await expect(page).toHaveURL(/\/button$/)

  await page.setViewportSize({ width: 390, height: 844 })
  await expect(pagination.getByRole("link")).toHaveCount(2)
  await expect(pagination.getByRole("link", { name: "Next Checkbox" })).toBeVisible()
  await pagination.getByRole("link", { name: "Previous Installation" }).click()
  await expect(page).toHaveURL(/\/installation$/)
})

test("the desktop sidebar uses compact links and sticks below the header", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/button")

  const navigation = page.getByRole("navigation", { name: "Documentation", exact: true })
  const button = navigation.getByRole("link", { name: "Button", exact: true })
  await expect(button).toHaveAttribute("aria-current", "page")
  await expect(button).toHaveCSS("height", "30px")

  await page.getByRole("heading", { name: "Usage", exact: true }).evaluate(
    (heading) => heading.scrollIntoView(),
  )
  const header = page.getByRole("banner")
  await expect.poll(async () => {
    const [sidebar, banner] = await Promise.all([navigation.boundingBox(), header.boundingBox()])
    return sidebar && banner ? sidebar.y - (banner.y + banner.height) : -1
  }).toBeCloseTo(9.6, 1)
})
