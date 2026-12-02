import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { expect, type Locator, type Page } from "@playwright/test"

import { test } from "./consumer"

async function dragHandle(page: Page, handle: Locator, x: number, y: number) {
  await handle.scrollIntoViewIfNeeded()
  const box = (await handle.boundingBox())!
  const startX = box.x + box.width / 2
  const startY = box.y + box.height / 2
  await page.mouse.move(startX, startY)
  await page.mouse.down()
  await page.mouse.move(startX + x, startY + y, { steps: 4 })
  await page.mouse.up()
}

test("installs editable Resizable and resizes the horizontal reference panels", async ({
  consumer,
  page,
  request,
}) => {
  const item = await request.get(consumer.registryUrl + "resizable.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    name: "resizable",
    type: "registry:ui",
    files: expect.arrayContaining([expect.objectContaining({ target: "@ui/resizable.tsx" })]),
  })
  const installed = await readFile(join(consumer.directory, "src/design/ui/resizable.tsx"), "utf8")
  expect(installed).toContain("@ui-sdk/react/resizable")

  await page.goto(new URL("/resizable", consumer.url).href)
  const horizontal = page.getByRole("region", { name: "Horizontal", exact: true })
  const handle = horizontal.getByRole("separator")
  await expect(handle).toHaveAttribute("aria-orientation", "vertical")
  await expect(handle).toHaveCSS("width", "1px")
  await expect(handle).toHaveAttribute("aria-valuenow", "25")
  await handle.press("ArrowRight")
  await expect(handle).toHaveAttribute("aria-valuenow", "30")
  await dragHandle(page, handle, 38, 0)
  await expect.poll(async () => Number(await handle.getAttribute("aria-valuenow"))).toBeGreaterThan(35)

  const withHandle = page.getByRole("region", { name: "With Handle", exact: true })
  const visibleGripHandle = withHandle.getByRole("separator", { name: "Resize panels" })
  await expect(visibleGripHandle.locator(":scope > [aria-hidden=true]")).toBeVisible()
  await visibleGripHandle.press("ArrowRight")
  await expect(visibleGripHandle).toHaveAttribute("aria-valuenow", "30")

  const demo = page.getByRole("region", { name: "Resizable demo", exact: true })
  const outer = demo.getByRole("separator").first()
  const inner = demo.getByRole("separator").last()
  await expect(outer).toHaveAttribute("aria-orientation", "vertical")
  await expect(inner).toHaveAttribute("aria-orientation", "horizontal")
  const outerGrip = outer.locator(":scope > [aria-hidden=true]")
  const innerGrip = inner.locator(":scope > [aria-hidden=true]")
  await expect(outerGrip).toBeVisible()
  await expect(innerGrip).toBeVisible()
  expect((await outerGrip.boundingBox())!.height).toBe(24)
  expect((await innerGrip.boundingBox())!.width).toBe(24)
  await inner.press("ArrowDown")
  await expect(inner).toHaveAttribute("aria-valuenow", "30")
  await expect(outer).toHaveAttribute("aria-valuenow", "50")
})

test("fills the reference min-height group and moves its horizontal handle", async ({ consumer, page }) => {
  await page.goto(new URL("/resizable", consumer.url).href)
  const vertical = page.getByRole("region", { name: "Vertical", exact: true })
  const handle = vertical.getByRole("separator")
  const header = vertical.locator('[data-slot="resizable-panel"]').first()
  const content = vertical.locator('[data-slot="resizable-panel"]').last()

  await expect(handle).toHaveAttribute("aria-orientation", "horizontal")
  await expect(handle).toHaveCSS("height", "1px")
  await expect.poll(async () => (await header.boundingBox())!.height).toBeCloseTo(49.25)
  await expect.poll(async () => (await content.boundingBox())!.height).toBeCloseTo(147.75)
  await handle.press("ArrowDown")
  await expect(handle).toHaveAttribute("aria-valuenow", "30")
  await dragHandle(page, handle, 0, 30)
  await expect.poll(async () => (await header.boundingBox())!.height).toBeGreaterThan(80)
})

test("contains padded content when a reference panel shrinks to zero", async ({ consumer, page }) => {
  await page.goto(new URL("/resizable", consumer.url).href)
  for (const [name, leadingContent] of [["Horizontal", "Sidebar"], ["Vertical", "Header"]]) {
    const example = page.getByRole("region", { name, exact: true })
    const handle = example.getByRole("separator")
    const contentIsHit = (text: string) => example.getByText(text, { exact: true }).evaluate((element) => {
      const { left, top, width, height } = element.getBoundingClientRect()
      return document.elementsFromPoint(left + width / 2, top + height / 2).includes(element)
    })

    await handle.scrollIntoViewIfNeeded()
    await expect.poll(() => contentIsHit(leadingContent)).toBe(true)
    await handle.press("Home")
    await expect(handle).toHaveAttribute("aria-valuenow", "0")
    await expect.poll(() => contentIsHit(leadingContent)).toBe(false)
    await expect.poll(() => contentIsHit("Content")).toBe(true)

    await handle.press("End")
    await expect(handle).toHaveAttribute("aria-valuenow", "100")
    await expect.poll(() => contentIsHit("Content")).toBe(false)
    await expect.poll(() => contentIsHit(leadingContent)).toBe(true)
  }
})

test("updates the published Controlled example with panel IDs and honors its minimums", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/resizable", consumer.url).href)
  const controlled = page.getByRole("region", { name: "Controlled", exact: true })
  const handle = controlled.getByRole("separator")

  await expect(controlled.getByText("30%", { exact: true })).toBeVisible()
  await expect(controlled.getByText("70%", { exact: true })).toBeVisible()
  await handle.press("ArrowRight")
  await expect(controlled.getByText("35%", { exact: true })).toBeVisible()
  await expect(controlled.getByText("65%", { exact: true })).toBeVisible()
  await handle.press("Home")
  await expect(controlled.getByText("20%", { exact: true })).toBeVisible()
  await expect(controlled.getByText("80%", { exact: true })).toBeVisible()
  await handle.press("End")
  await expect(handle).toHaveAttribute("aria-valuenow", "70")
})

test("converts the v4 sizing units and retains constraints when writing direction changes", async ({
  consumer,
  page,
}) => {
  await page.setViewportSize({ width: 640, height: 800 })
  await page.goto(new URL("/resizable", consumer.url).href)
  const sizing = page.getByRole("region", { name: "Sizing", exact: true })
  const pixels = sizing.locator("#pixels")
  const remaining = sizing.locator("#remaining")
  const handle = sizing.getByRole("separator", { name: "Resize pixels" })
  const width = (panel: Locator) => expect.poll(async () => (await panel.boundingBox())!.width)

  await expect(pixels).toHaveAttribute("data-slot", "pixel-panel")
  await width(pixels).toBeCloseTo(96, 1)
  await expect(sizing.getByRole("status", { name: "Layout" })).toContainText('"pixels":24.')
  await expect(sizing.getByRole("status", { name: "User commit" })).toHaveText("false")
  await handle.focus()
  await page.keyboard.down("Home")
  await width(pixels).toBeCloseTo(64, 1)
  await expect(sizing.getByRole("status", { name: "Layout" })).toContainText('"pixels":16.')
  await expect(sizing.getByRole("status", { name: "User commit" })).toHaveText("true")
  await page.keyboard.up("Home")

  await sizing.getByRole("button", { name: "Switch writing direction" }).click()
  await expect(handle).toHaveCSS("direction", "rtl")
  await width(pixels).toBeCloseTo(64, 1)
  expect((await pixels.boundingBox())!.x).toBeGreaterThan((await remaining.boundingBox())!.x)
  await handle.press("ArrowLeft")
  await width(pixels).toBeGreaterThan(64)
  await dragHandle(page, handle, -200, 0)
  await width(pixels).toBeCloseTo(128, 1)

  await width(sizing.locator("#percentage")).toBeCloseTo(99.75, 1)

  const relative = sizing.locator("#relative")
  const relativeHandle = sizing.getByRole("separator", { name: "Resize relative" })
  await width(relative).toBeCloseTo(80, 1)
  await relativeHandle.press("Home")
  await width(relative).toBeCloseTo(60, 1)
  await relativeHandle.press("End")
  await width(relative).toBeCloseTo(128, 1)
  await page.setViewportSize({ width: 600, height: 800 })
  await width(relative).toBeCloseTo(120, 1)

  await expect.poll(async () => (await sizing.locator("#viewport-height").boundingBox())!.height)
    .toBeCloseTo(80, 1)
})
