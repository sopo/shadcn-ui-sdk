import { expect } from "@playwright/test"

import { test } from "./consumer"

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
  const box = await track.boundingBox()
  if (!box) throw new Error("Expected a visible slider track")
  const y = box.y + box.height / 2
  await page.mouse.click(box.x + box.width * 0.25, y)
  await expect(thumb).toHaveValue("25")
  await page.mouse.move(box.x + box.width * 0.25, y)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width * 0.5, y, { steps: 4 })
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
  const verticalBox = await verticalTrack.boundingBox()
  if (!verticalBox) throw new Error("Expected a visible vertical slider track")
  await page.mouse.click(verticalBox.x + verticalBox.width / 2, verticalBox.y + verticalBox.height * 0.25)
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
  const rtlBox = await rtlTrack.boundingBox()
  if (!rtlBox) throw new Error("Expected a visible RTL slider track")
  await page.mouse.click(rtlBox.x + rtlBox.width / 2, rtlBox.y + rtlBox.height / 2)
  await expect(rtlThumb).toHaveValue("50")
  await rtl.getByRole("combobox", { name: "Language" }).selectOption("en")
  await rtlThumb.press("ArrowRight")
  await expect(rtlThumb).toHaveValue("51")
})
