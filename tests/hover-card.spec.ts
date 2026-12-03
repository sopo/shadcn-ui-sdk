import { expect } from "@playwright/test"
import { test } from "./consumer"

test("the installed hover card honors trigger delays and stays open when the pointer enters the card", async ({
  consumer,
  page,
}) => {
  await page.clock.install()
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto(new URL("/hover-card", consumer.url).href)

  const trigger = page.getByRole("link", { name: "Next.js" })
  const preview = page.getByText("Next.js documentation", { exact: true })

  await expect(trigger).toBeVisible()
  await trigger.hover()
  await page.clock.runFor(100)
  await expect(preview).toBeHidden()
  await page.clock.runFor(200)
  await expect(preview).toBeVisible()

  await preview.hover()
  await page.clock.runFor(650)
  await expect(preview).toBeVisible()

  await page.mouse.move(1, 1)
  await page.clock.runFor(100)
  await expect(preview).toBeVisible()
  await page.clock.runFor(550)
  await expect(preview).toBeHidden()
})

test("keyboard focus previews the link, Escape dismisses the card, and Enter follows the link", async ({
  consumer,
  page,
}) => {
  const destination = "https://nextjs.org/docs"
  await page.route(destination, (route) => route.fulfill({
    contentType: "text/html",
    body: "<h1>Next.js documentation</h1>",
  }))
  await page.clock.install()
  await page.goto(new URL("/hover-card", consumer.url).href)

  const trigger = page.getByRole("link", { name: "Next.js", exact: true })
  const preview = page.getByText("Next.js documentation", { exact: true })

  await expect(trigger).toBeVisible()
  await page.keyboard.press("Tab")
  await expect(trigger).toBeFocused()
  await page.clock.runFor(300)
  await expect(preview).toBeVisible({ timeout: 100 })
  await page.keyboard.press("Escape")
  await expect(preview).toBeHidden()
  await expect(trigger).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(page).toHaveURL(destination)
})

test("the published side choices open their cards on the requested side", async ({ consumer, page }) => {
  await page.goto(new URL("/hover-card", consumer.url).href)
  const example = page.getByRole("region", { name: "Sides", exact: true })
  const card = example.locator('[data-slot="hover-card-content"]')

  for (const side of ["left", "top", "bottom", "right"]) {
    const trigger = example.getByRole("button", { name: side, exact: true })
    await expect(trigger).toBeVisible()
    await trigger.hover()
    await expect(card).toHaveAttribute("data-side", side)
    await expect(card).toContainText(`This hover card appears on the ${side} side of the trigger.`)
    await page.mouse.move(1, 1)
    await expect(card).toBeHidden()
  }
})

test("the published RTL example resolves inline placement and flips at the viewport edge", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/hover-card", consumer.url).href)
  const example = page.getByRole("region", { name: "RTL", exact: true })
  const trigger = example.getByRole("button", { name: "بداية السطر" })
  const card = example.locator('[data-slot="hover-card-content"]')

  await expect(trigger).toBeVisible()
  await trigger.hover()
  await expect(card).toHaveCSS("direction", "rtl")
  await expect(card).toHaveAttribute("data-side", "right")
  await page.mouse.move(1, 1)
  await expect(card).toBeHidden()

  await page.setViewportSize({ width: 390, height: 700 })
  await trigger.evaluate((element) => {
    Object.assign(element.style, { position: "fixed", right: "6px", top: "400px" })
  })
  await trigger.hover()
  await expect(card).toHaveAttribute("data-side", "left")
  await expect.poll(async () => {
    const preview = await card.boundingBox()
    const button = await trigger.boundingBox()
    return Boolean(preview && button && preview.x >= 0 && preview.x + preview.width < button.x)
  }).toBe(true)
})
