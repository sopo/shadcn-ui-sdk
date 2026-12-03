import { expect, type Locator } from "@playwright/test"

import { test } from "./consumer"

async function visibleBox(locator: Locator) {
  const box = await locator.boundingBox()
  if (!box) throw new Error(`Expected a visible box for ${locator}`)
  return box
}

async function pointIn(locator: Locator, x = 0.5, y = 0.5): Promise<[number, number]> {
  const box = await visibleBox(locator)
  return [box.x + box.width * x, box.y + box.height * y]
}

test("installs Slider at the UI alias and adjusts a named thumb by pointer and keyboard", async ({
  consumer,
  page,
  request,
}) => {
  const response = await request.get(consumer.registryUrl + "slider.json")
  expect(response.ok()).toBe(true)
  expect(await response.json()).toMatchObject({
    name: "slider",
    files: expect.arrayContaining([expect.objectContaining({ target: "@ui/slider.tsx" })]),
  })

  await page.goto(new URL("/slider", consumer.url).href)
  const preview = page.getByRole("region", { name: "Slider demo" })
  const thumb = preview.getByRole("slider", { name: "Slider" })
  await expect(thumb).toHaveValue("75")
  await page.keyboard.press("Tab")
  await expect(thumb).toBeFocused()
  await thumb.press("ArrowRight")
  await expect(thumb).toHaveValue("76")
  await thumb.press("End")
  await expect(thumb).toHaveValue("100")
  await thumb.press("ArrowRight")
  await expect(thumb).toHaveValue("100")
  await thumb.press("Home")
  await expect(thumb).toHaveValue("0")

  const track = preview.locator('[data-slot="slider-track"]')
  const quarter = await pointIn(track, 0.25)
  await page.mouse.click(...quarter)
  await expect(thumb).toHaveValue("25")
  await page.mouse.move(...quarter)
  await page.mouse.down()
  await page.mouse.move(...await pointIn(track), { steps: 4 })
  await page.mouse.up()
  await expect(thumb).toHaveValue("50")
})

test("range and multiple-thumb sliders step each named thumb independently", async ({ consumer, page }) => {
  await page.goto(new URL("/slider", consumer.url).href)

  const range = page.getByRole("region", { name: "Range", exact: true })
  const start = range.getByRole("slider", { name: "Slider 1" })
  const end = range.getByRole("slider", { name: "Slider 2" })
  await expect(start).toHaveValue("25")
  await expect(end).toHaveValue("50")
  await start.press("ArrowRight")
  await expect(start).toHaveValue("30")
  await expect(end).toHaveValue("50")
  await page.keyboard.press("Tab")
  await expect(end).toBeFocused()
  await end.press("ArrowLeft")
  await expect(start).toHaveValue("30")
  await expect(end).toHaveValue("45")

  const multiple = page.getByRole("region", { name: "Multiple Thumbs" })
  const low = multiple.getByRole("slider", { name: "Slider 1" })
  const middle = multiple.getByRole("slider", { name: "Slider 2" })
  const high = multiple.getByRole("slider", { name: "Slider 3" })
  await expect(low).toHaveValue("10")
  await expect(middle).toHaveValue("20")
  await expect(high).toHaveValue("70")
  await middle.press("ArrowRight")
  await expect(low).toHaveValue("10")
  await expect(middle).toHaveValue("30")
  await expect(high).toHaveValue("70")
  await high.press("PageDown")
  await expect(high).toHaveValue("60")
})

test("a dragged range thumb stops at its neighbor", async ({ consumer, page }) => {
  await page.goto(new URL("/slider", consumer.url).href)

  const range = page.getByRole("region", { name: "Range", exact: true })
  const start = range.getByRole("slider", { name: "Slider 1" })
  const end = range.getByRole("slider", { name: "Slider 2" })
  const startFace = range.locator('[data-slot="slider-thumb"]').filter({
    has: page.getByRole("slider", { name: "Slider 1" }),
  })
  const track = range.locator('[data-slot="slider-track"]')
  await expect(start).toHaveValue("25")
  await expect(end).toHaveValue("50")

  const startPoint = await pointIn(startFace)
  const pastNeighbor = await pointIn(track, 0.8)
  await page.mouse.move(...startPoint)
  await page.mouse.down()
  await page.mouse.move(...pastNeighbor, { steps: 8 })
  await page.mouse.up()

  await expect(start).toBeFocused()
  await expect(start).toHaveValue("50")
  await expect(end).toHaveValue("50")
})

test("keeps horizontal, vertical, and RTL thumbs inside the slider at both bounds", async ({ consumer, page }) => {
  await page.goto(new URL("/slider", consumer.url).href)

  const directions = [
    { region: "Slider demo", start: "Home", end: "End", position: "x", size: "width" },
    { region: "Vertical", start: "End", end: "Home", position: "y", size: "height" },
    { region: "RTL", start: "End", end: "Home", position: "x", size: "width" },
  ] as const

  for (const { region, start, end, position, size } of directions) {
    await test.step(region, async () => {
      const slider = page.getByRole("region", { name: region, exact: true }).locator('[data-slot="slider"]').first()
      const thumb = slider.getByRole("slider")
      const thumbFace = slider.locator('[data-slot="slider-thumb"]')
      await slider.scrollIntoViewIfNeeded()
      const box = await visibleBox(slider)

      await thumb.press(start)
      let thumbBox = await visibleBox(thumbFace)
      expect(thumbBox[position]).toBeCloseTo(box[position], 1)

      await thumb.press(end)
      thumbBox = await visibleBox(thumbFace)
      expect(thumbBox[position] + thumbBox[size]).toBeCloseTo(box[position] + box[size], 1)
    })
  }
})

test("controlled, vertical, RTL, and disabled Sliders preserve their documented behavior", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/slider", consumer.url).href)

  const controlled = page.getByRole("region", { name: "Controlled" })
  const low = controlled.getByRole("slider", { name: "Slider 1" })
  const high = controlled.getByRole("slider", { name: "Slider 2" })
  await expect(controlled.getByText("0.3, 0.7", { exact: true })).toBeVisible()
  await low.press("ArrowRight")
  await expect(low).toHaveValue("0.4")
  await expect(high).toHaveValue("0.7")
  await expect(controlled.getByText("0.4, 0.7", { exact: true })).toBeVisible()
  await high.press("ArrowLeft")
  await expect(controlled.getByText("0.4, 0.6", { exact: true })).toBeVisible()

  const vertical = page.getByRole("region", { name: "Vertical" })
  const firstVertical = vertical.getByRole("slider").first()
  await expect(firstVertical).toHaveAttribute("aria-orientation", "vertical")
  await firstVertical.press("ArrowUp")
  await expect(firstVertical).toHaveValue("51")
  const verticalTrack = vertical.locator('[data-slot="slider-track"]').first()
  await page.mouse.click(...await pointIn(verticalTrack, 0.5, 0.25))
  await expect(firstVertical).toHaveValue("75")

  const disabled = page.getByRole("region", { name: "Disabled" })
  const disabledThumb = disabled.getByRole("slider")
  await expect(disabledThumb).toBeDisabled()
  await disabled.locator('[data-slot="slider-track"]').click({ position: { x: 8, y: 3 } })
  await expect(disabledThumb).toHaveValue("50")
  await expect(disabledThumb).not.toBeFocused()

  const rtl = page.getByRole("region", { name: "RTL" })
  const rtlThumb = rtl.getByRole("slider")
  await rtlThumb.press("ArrowLeft")
  await expect(rtlThumb).toHaveValue("76")
  const rtlTrack = rtl.locator('[data-slot="slider-track"]')
  await page.mouse.click(...await pointIn(rtlTrack, 0.65))
  await expect(rtlThumb).toHaveValue("35")
  await rtl.getByRole("combobox", { name: "Language" }).selectOption("en")
  await rtlThumb.press("ArrowRight")
  await expect(rtlThumb).toHaveValue("36")
})
