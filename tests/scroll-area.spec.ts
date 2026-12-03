import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { expect } from "@playwright/test"

import { test } from "./consumer"

test("installs an editable Scroll Area at the consumer's configured UI path", async ({
  consumer,
  request,
}) => {
  const item = await request.get(consumer.registryUrl + "scroll-area.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    name: "scroll-area",
    type: "registry:ui",
    files: expect.arrayContaining([expect.objectContaining({ target: "@ui/scroll-area.tsx" })]),
  })
  const installed = await readFile(join(consumer.directory, "src/design/ui/scroll-area.tsx"), "utf8")
  expect(installed).toContain("@ui-sdk/react/scroll-area")
})

test("wheel, keyboard, and thumb dragging move the installed vertical viewport", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/scroll-area", consumer.url).href)
  const region = page.getByRole("region", { name: "Vertical" })
  const viewport = region.locator('[data-slot="scroll-area-viewport"]')
  const thumb = region.locator('[data-slot="scroll-area-thumb"]')
  const scrollTop = () => viewport.evaluate((element) => element.scrollTop)

  await expect(thumb).toBeVisible()
  await expect(thumb).toHaveAttribute("data-orientation", "vertical")
  const initialThumb = (await thumb.boundingBox())!
  await viewport.hover()
  await page.mouse.wheel(0, 240)
  await expect.poll(scrollTop).toBeGreaterThan(0)
  await expect.poll(async () => (await thumb.boundingBox())!.y).toBeGreaterThan(initialThumb.y)

  await page.keyboard.press("Tab")
  await expect(viewport).toBeFocused()
  await page.keyboard.press("Home")
  await expect.poll(scrollTop).toBe(0)

  const { x, y, width, height } = (await thumb.boundingBox())!
  await page.mouse.move(x + width / 2, y + height / 2)
  await page.mouse.down()
  await page.mouse.move(x + width / 2, y + height / 2 + 80, { steps: 8 })
  await page.mouse.up()
  await expect.poll(scrollTop).toBeGreaterThan(240)
  await expect(viewport).toBeFocused()
})

for (const direction of ["ltr", "rtl"] as const) {
  test(`the horizontal reference scrolls and drags in ${direction}`, async ({ consumer, page }) => {
    await page.goto(new URL("/scroll-area?dir=" + direction, consumer.url).href, {
      waitUntil: "domcontentloaded",
    })
    const region = page.getByRole("region", { name: "Horizontal" })
    const viewport = region.locator('[data-slot="scroll-area-viewport"]')
    const horizontal = region.locator('[data-slot="scroll-area-thumb"][data-orientation="horizontal"]')
    const vertical = region.locator('[data-slot="scroll-area-thumb"][data-orientation="vertical"]')
    const directionSign = direction === "ltr" ? 1 : -1
    const inlineOffset = () => viewport.evaluate((element, sign) => element.scrollLeft * sign, directionSign)

    await expect(viewport).toHaveCSS("direction", direction)
    await expect(horizontal).toBeVisible()
    await expect(vertical).toBeHidden()
    expect(await viewport.evaluate((element) => element.scrollLeft)).toBe(0)
    await viewport.press(direction === "ltr" ? "ArrowRight" : "ArrowLeft")
    await expect.poll(inlineOffset).toBeGreaterThan(0)

    await horizontal.scrollIntoViewIfNeeded()
    await viewport.evaluate((element) => element.scrollTo({ left: 0, behavior: "instant" }))
    await expect.poll(inlineOffset).toBeCloseTo(0)
    const { x, y, width, height } = (await horizontal.boundingBox())!
    const thumbX = x + width / 2
    const thumbY = y + height / 2
    await page.mouse.move(thumbX, thumbY)
    await page.mouse.down()
    await page.mouse.move(thumbX + (70 * directionSign), thumbY, { steps: 8 })
    await page.mouse.up()
    await expect.poll(inlineOffset).toBeGreaterThan(70)
  })
}

test("shows a thumb only on axes where content overflows", async ({ consumer, page }) => {
  await page.goto(new URL("/scroll-area", consumer.url).href, { waitUntil: "domcontentloaded" })
  const region = page.getByRole("region", { name: "Horizontal" })
  const root = region.locator('[data-slot="scroll-area"]')
  const horizontal = region.locator('[data-slot="scroll-area-thumb"][data-orientation="horizontal"]')
  const vertical = region.locator('[data-slot="scroll-area-thumb"][data-orientation="vertical"]')

  await expect(horizontal).toBeVisible()
  await expect(vertical).toBeHidden()

  await root.evaluate((element) => { element.style.height = "240px" })
  await expect(horizontal).toBeVisible()
  await expect(vertical).toBeVisible()
  const horizontalTrack = region.locator('[data-slot="scroll-area-scrollbar"][data-orientation="horizontal"]')
  const verticalTrack = region.locator('[data-slot="scroll-area-scrollbar"][data-orientation="vertical"]')
  await expect.poll(async () => {
    const [horizontalBox, verticalBox] = await Promise.all([
      horizontalTrack.boundingBox(),
      verticalTrack.boundingBox(),
    ])
    return horizontalBox!.x + horizontalBox!.width - verticalBox!.x
  }).toBeLessThanOrEqual(1)

  await root.evaluate((element) => { element.style.width = "1100px" })
  await expect(horizontal).toBeHidden()
  await expect(vertical).toBeVisible()

  await root.evaluate((element) => { element.style.removeProperty("height") })
  await expect(horizontal).toBeHidden()
  await expect(vertical).toBeHidden()
})
