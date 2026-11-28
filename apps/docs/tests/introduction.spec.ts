import { expect, test } from "@playwright/test"

test("the homepage showcases the registry and links to the component docs", async ({ page }) => {
  await page.goto("/")
  await expect(page).toHaveTitle("shadcn UI SDK")
  await expect(page.getByRole("heading", {
    level: 1,
    name: "Shadcn on top of UI-SDK that simple",
  })).toBeVisible()

  const components = page.getByRole("region", { name: "Components" })
  await expect(components.getByText("Items added:")).toHaveCount(0)
  await components.getByRole("link", { name: "View Button" }).press("Enter")
  await expect(page).toHaveURL(/\/button$/)
  await page.getByRole("link", { name: "shadcn UI SDK" }).click()
  await expect(page).toHaveURL("/")
})

test("the introduction lists published pages and is reachable from the mobile menu", async ({
  page,
}) => {
  await page.goto("/")
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Docs" }).click()
  await expect(page).toHaveURL(/\/introduction$/)
  await expect(page).toHaveTitle("Introduction | shadcn UI SDK")
  await expect(page.getByRole("heading", { name: "Introduction" })).toBeVisible()
  await expect(page.getByRole("main")).toContainText("shadcn CLI")
  await expect(page.getByRole("main")).toContainText("UI SDK")

  const navigation = page.getByRole("navigation", { name: "Documentation" })
  const introduction = navigation.getByRole("link", { name: "Introduction" })
  await expect(introduction).toHaveAttribute("aria-current", "page")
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
  await menu.getByRole("link", { name: "Introduction" }).click()
  await expect(menu).toBeHidden()
  await expect(page).toHaveURL(/\/introduction$/)
})
