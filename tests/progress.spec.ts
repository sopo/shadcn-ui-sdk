import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { expect } from "@playwright/test"
import { test } from "./consumer"

test("installs editable Progress and reports a named numeric value", async ({ consumer, page, request }) => {
  const response = await request.get(consumer.registryUrl + "progress.json")
  expect(response.ok()).toBe(true)
  expect(await response.json()).toMatchObject({
    name: "progress",
    type: "registry:ui",
    dependencies: expect.arrayContaining(["@ui-sdk/react@0.1.0-beta.17", "@ui-sdk/core@0.1.0-beta.17"]),
    files: expect.arrayContaining([expect.objectContaining({ target: "@ui/progress.tsx" })]),
  })

  const source = await readFile(join(consumer.directory, "src/design/ui/progress.tsx"), "utf8")
  expect(source).toContain("@ui-sdk/react/progress")

  await page.goto(new URL("/progress", consumer.url).href)
  const progress = page.getByRole("region", { name: "Label", exact: true })
    .getByRole("progressbar", { name: "Upload progress" })
  await expect(progress).toHaveAttribute("aria-valuenow", "56")
  await expect(progress.getByText("56%")).toBeVisible()
})

test("controlled updates keep the fill, numeric value, and displayed value in sync", async ({ consumer, page }) => {
  await page.goto(new URL("/progress", consumer.url).href)
  const example = page.getByRole("region", { name: "Upload", exact: true })
  const progress = example.getByRole("progressbar", { name: "Files uploaded" })
  const slider = example.getByRole("slider", { name: "Set uploaded files" })
  const track = progress.locator('[data-slot="progress-track"]')
  const indicator = progress.locator('[data-slot="progress-indicator"]')
  const fillPercent = async () => {
    const [fill, rail] = await Promise.all([indicator.boundingBox(), track.boundingBox()])
    return fill && rail ? Math.round(fill.width / rail.width * 100) : null
  }

  const expectProgress = async (value: number, percent: number) => {
    await expect(progress).toHaveAttribute("aria-valuenow", String(value))
    await expect(progress.getByText(`${value} of 4 (${percent}%)`)).toBeVisible()
    await expect.poll(fillPercent).toBe(percent)
  }

  await expectProgress(2, 50)
  await slider.press("Home")
  await expectProgress(0, 0)
  await slider.press("End")
  await expectProgress(4, 100)
})

test("RTL fills the track from the right and positions the label and value at opposite ends", async ({ consumer, page }) => {
  await page.goto(new URL("/progress", consumer.url).href)
  const example = page.getByRole("region", { name: "RTL", exact: true })
  const progress = example.getByRole("progressbar", { name: "تقدم الرفع" })
  const label = progress.getByText("تقدم الرفع", { exact: true })
  const value = progress.getByText("٥٦%", { exact: true })
  const track = progress.locator('[data-slot="progress-track"]')
  const indicator = progress.locator('[data-slot="progress-indicator"]')
  await expect(value).toBeVisible()
  await expect(progress).toHaveAttribute("aria-valuenow", "56")

  const [rail, fill, labelBox, valueBox] = await Promise.all(
    [track, indicator, label, value].map((part) => part.boundingBox()),
  )
  expect(Math.round(fill!.width / rail!.width * 100)).toBe(56)
  expect(fill!.x + fill!.width).toBeCloseTo(rail!.x + rail!.width, 0)
  expect(valueBox!.x + valueBox!.width).toBeLessThan(labelBox!.x)
  expect(rail!.y).toBeGreaterThan(labelBox!.y)
})
