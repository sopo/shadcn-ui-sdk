import { expect } from "@playwright/test"
import { test } from "./consumer"

test("the installed basic popover opens with the keyboard or pointer and dismisses with focus return", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/popover", consumer.url).href)
  const example = page.getByRole("region", { name: "Basic", exact: true })
  const trigger = example.getByRole("button", { name: "Open Popover", exact: true })
  const popover = page.getByRole("dialog", { name: "Dimensions" })

  await trigger.press("Enter")
  await expect(popover).toBeFocused()
  await expect(popover).toHaveAccessibleDescription("Set the dimensions for the layer.")
  await page.keyboard.press("Escape")
  await expect(popover).toBeHidden()
  await expect(trigger).toBeFocused()

  await trigger.click()
  await expect(popover).toBeFocused()
  await page.mouse.click(1, 1)
  await expect(popover).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("logical RTL sides resolve from the popup direction and flip at the viewport edge", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/popover", consumer.url).href)
  const example = page.getByRole("region", { name: "RTL", exact: true })
  const trigger = example.getByRole("button", { name: "بداية السطر" })
  const popover = page.getByRole("dialog", { name: "الأبعاد" })

  await trigger.click()
  await expect(popover).toHaveCSS("direction", "rtl")
  await expect(popover).toHaveAttribute("data-side", "right")
  await page.keyboard.press("Escape")
  await expect(popover).toBeHidden()

  await page.setViewportSize({ width: 390, height: 700 })
  await trigger.evaluate((element) => {
    Object.assign(element.style, { position: "fixed", right: "6px", top: "400px" })
  })
  await trigger.click()
  await expect(popover).toHaveAttribute("data-side", "left")
  await expect.poll(async () => {
    const panel = await popover.boundingBox()
    const button = await trigger.boundingBox()
    return Boolean(panel && button && panel.x >= 0 && panel.x + panel.width <= button.x)
  }).toBe(true)
})

test("the published align example lines up each edge or center with its trigger", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/popover", consumer.url).href)
  const example = page.getByRole("region", { name: "Align", exact: true })
  const positions = [
    { name: "Start", align: "start", fraction: 0 },
    { name: "Center", align: "center", fraction: 0.5 },
    { name: "End", align: "end", fraction: 1 },
  ] as const

  for (const { name, align, fraction } of positions) {
    const trigger = example.getByRole("button", { name, exact: true })
    await expect(trigger).toBeVisible()
    await trigger.click()
    const popover = example.getByRole("dialog")
    await expect(popover).toHaveText(`Aligned to ${align}`)
    await expect.poll(async () => {
      const popup = await popover.boundingBox()
      const button = await trigger.boundingBox()
      if (!popup || !button) return Infinity
      return Math.abs(popup.x + popup.width * fraction - button.x - button.width * fraction)
    }).toBeLessThan(1.5)
    await page.keyboard.press("Escape")
    await expect(popover).toBeHidden()
  }
})

test("the published form focuses its first field and accepts keyboard input", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/popover", consumer.url).href)
  const example = page.getByRole("region", { name: "With Form", exact: true })
  const trigger = example.getByRole("button", { name: "Open Popover", exact: true })
  await expect(trigger).toBeVisible()
  await trigger.press("Space")

  const popover = page.getByRole("dialog", { name: "Dimensions" })
  const width = popover.getByRole("textbox", { name: "Width", exact: true })
  const height = popover.getByRole("textbox", { name: "Height", exact: true })
  await expect(width).toBeFocused()
  await width.fill("80%")
  await page.keyboard.press("Tab")
  await expect(height).toBeFocused()
  await height.fill("40px")
  await expect(width).toHaveValue("80%")
  await expect(height).toHaveValue("40px")

  await page.keyboard.press("Escape")
  await expect(popover).toBeHidden()
  await expect(trigger).toBeFocused()
})
