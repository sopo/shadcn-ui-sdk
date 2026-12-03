import { expect } from "@playwright/test"
import { test } from "./consumer"

test("the installed Button follows the consumer theme and radius in light and dark mode", async ({
  consumer,
  page,
}) => {
  await page.goto(consumer.url)
  const button = page.getByRole("button", { name: "Count activation" })

  await expect(button).toHaveCSS("background-color", "oklch(0.205 0 0)")
  await expect(button).toHaveCSS("color", "oklch(0.985 0 0)")
  await expect(button).toHaveCSS("border-top-left-radius", "8px")

  await page.locator("html").evaluate((html) => html.classList.add("dark"))
  await expect(button).toHaveCSS("background-color", "oklch(0.922 0 0)")
  await expect(button).toHaveCSS("color", "oklch(0.205 0 0)")

  await page.locator("html").evaluate((html) => html.style.setProperty("--radius", "20px"))
  await expect(button).toHaveCSS("border-top-left-radius", "16px")
})

test("the documented Button examples render the Vega variants and sizes", async ({ consumer, page }) => {
  await page.goto(consumer.url)
  const examples = page.getByRole("region", { name: "Button examples" })
  const button = (name: string) => examples.getByRole("button", { name, exact: true })

  await expect(button("Button")).toBeVisible()
  await expect(button("Default")).toHaveCSS("background-color", "oklch(0.205 0 0)")
  await expect(button("Secondary")).toHaveCSS("background-color", "oklch(0.97 0 0)")
  await expect(button("Outline")).toHaveCSS("border-top-color", "oklch(0.922 0 0)")
  await expect(button("Ghost")).toHaveCSS("background-color", "rgba(0, 0, 0, 0)")
  await expect(button("Destructive")).toHaveCSS("color", "oklch(0.577 0.245 27.325)")
  await button("Link variant").hover()
  await expect(button("Link variant")).toHaveCSS("text-decoration-line", "underline")

  for (const [textLabel, iconLabel, size] of [
    ["Extra small", "Extra small icon", "24px"],
    ["Small", "Small icon", "32px"],
    ["Default size", "Default icon", "36px"],
    ["Large", "Large icon", "40px"],
  ]) {
    await expect(button(textLabel)).toHaveCSS("height", size)
    await expect(button(iconLabel)).toHaveCSS("height", size)
    await expect(button(iconLabel)).toHaveCSS("width", size)
  }

  await expect(button("New Branch")).toHaveCSS("padding-left", "8px")
  await expect(button("Fork")).toHaveCSS("padding-right", "8px")
  const rounded = button("Get Started")
  await expect.poll(() => rounded.evaluate((node) => parseFloat(getComputedStyle(node).borderTopLeftRadius)))
    .toBeGreaterThan(20)
  await expect(button("Generating").locator("svg")).toBeVisible()
})

test("buttonVariants styles a plain anchor that retains link behavior", async ({ consumer, page }) => {
  await page.goto(consumer.url)
  const link = page.getByRole("link", { name: "Login" })

  await expect(link).toHaveCSS("border-top-color", "oklch(0.922 0 0)")
  await expect(link).toHaveCSS("height", "36px")
  await link.press("Enter")
  await expect(page).toHaveURL(/#button-examples$/)
})

test("the installed Button composes with a stock dropdown trigger by pointer and keyboard", async ({
  consumer,
  page,
}) => {
  await page.goto(consumer.url)
  const trigger = page.getByRole("button", { name: "Open", exact: true })
  const menu = page.getByRole("menu")

  await page.getByRole("button", { name: "Focus menu trigger" }).click()
  await expect(trigger).toBeFocused()
  await expect(trigger).toHaveAttribute("aria-haspopup", "menu")
  await expect(trigger).toHaveAttribute("aria-expanded", "false")

  await trigger.click()
  await expect(page.getByText("Trigger clicks:")).toHaveText("Trigger clicks: 1")
  await expect(menu.getByRole("menuitem", { name: "Profile" })).toBeVisible()
  await expect(trigger).toHaveAttribute("aria-expanded", "true")
  await expect(trigger).toHaveAttribute("aria-controls", /\S+/)
  await expect(menu).toHaveAttribute("id", (await trigger.getAttribute("aria-controls")) ?? "")

  await page.keyboard.press("Escape")
  await expect(menu).toBeHidden()
  await expect(trigger).toHaveAttribute("aria-expanded", "false")
  await expect(trigger).toBeFocused()

  for (const key of ["Enter", "Space", "ArrowDown"]) {
    await trigger.press(key)
    await expect(menu.getByRole("menuitem", { name: "Profile" })).toBeVisible()
    await expect(trigger).toHaveAttribute("aria-expanded", "true")
    await expect(menu.and(page.locator(":focus-within"))).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(menu).toBeHidden()
    await expect(trigger).toBeFocused()
  }
  await expect(page.getByText("Trigger key:")).toHaveText("Trigger key: ArrowDown")
})
