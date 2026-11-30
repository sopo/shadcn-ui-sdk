import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { expect } from "@playwright/test"

import { test } from "./consumer"

test("installs Tooltip at the configured UI alias and describes its composed trigger", async ({
  consumer,
  page,
  request,
}) => {
  const item = await request.get(consumer.registryUrl + "tooltip.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    name: "tooltip",
    type: "registry:ui",
    files: expect.arrayContaining([expect.objectContaining({ target: "@ui/tooltip.tsx" })]),
  })
  const installed = await readFile(join(consumer.directory, "src/design/ui/tooltip.tsx"), "utf8")
  expect(installed).toContain("@ui-sdk/react/tooltip")

  await page.goto(new URL("/tooltip", consumer.url).href)
  const trigger = page.getByRole("button", { name: "Hover", exact: true })
  const tooltip = page.getByRole("tooltip", { name: "Add to library" })
  await expect(trigger).toHaveAccessibleDescription("Add to library")
  await expect(tooltip).toBeHidden()

  await trigger.hover()
  await expect(tooltip).toBeVisible()
  await expect(trigger).not.toBeFocused()
  await page.keyboard.press("Escape")
  await expect(tooltip).toBeHidden()
})

test("provider delays an initial hover, groups nearby hints, and opens immediately on keyboard focus", async ({
  consumer,
  page,
}) => {
  await page.clock.install()
  await page.goto(new URL("/tooltip", consumer.url).href)
  const before = page.getByRole("button", { name: "Before hints" })
  const first = page.getByRole("button", { name: "First hint" })
  const second = page.getByRole("button", { name: "Second hint" })
  const firstTooltip = page.getByRole("tooltip", { name: "First description" })
  const secondTooltip = page.getByRole("tooltip", { name: "Second description" })

  await first.hover()
  await page.clock.runFor(700)
  await expect(firstTooltip).toBeHidden()
  await page.clock.runFor(300)
  await expect(firstTooltip).toBeVisible()

  await second.hover()
  await expect(secondTooltip).toBeVisible({ timeout: 400 })
  await expect(firstTooltip).toBeHidden()
  await before.hover()
  await page.clock.runFor(100)
  await expect(secondTooltip).toBeVisible()
  await page.clock.runFor(500)
  await expect(secondTooltip).toBeHidden()

  await before.focus()
  await page.keyboard.press("Tab")
  await expect(first).toBeFocused()
  await expect(firstTooltip).toBeVisible({ timeout: 400 })
  await page.keyboard.press("Escape")
  await expect(firstTooltip).toBeHidden()
  await expect(first).toBeFocused()
})

test("positions Tooltip with the published physical and logical sides and honors both offsets", async ({
  consumer,
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto(new URL("/tooltip", consumer.url).href)
  const region = page.getByRole("region", { name: "Tooltip positioning" })
  const tooltip = region.getByRole("tooltip").and(region.locator("[data-open]"))

  const arrow = tooltip.locator('[data-slot="tooltip-arrow"]')
  for (const side of ["left", "top", "bottom", "right"] as const) {
    await region.getByRole("button", { name: side, exact: true }).hover()
    await expect(tooltip).toHaveAttribute("data-side", side)
    await expect.poll(async () => {
      const [popup, tip] = await Promise.all([tooltip.boundingBox(), arrow.boundingBox()])
      if (!popup || !tip) return 0

      return {
        left: tip.x + tip.width - popup.x - popup.width,
        top: tip.y + tip.height - popup.y - popup.height,
        bottom: popup.y - tip.y,
        right: popup.x - tip.x,
      }[side]
    }).toBeGreaterThan(0)
  }

  const offsetTrigger = region.getByRole("button", { name: "Offset" })
  await offsetTrigger.hover()
  await expect(tooltip).toHaveAttribute("data-side", "bottom")
  await expect.poll(async () => {
    const anchor = await offsetTrigger.boundingBox()
    const popup = await tooltip.boundingBox()
    return anchor && popup && [
      Math.round(popup.y - anchor.y - anchor.height),
      Math.round(popup.x - anchor.x),
    ]
  }).toEqual([12, 6])

  await region.getByRole("button", { name: "بداية السطر" }).hover()
  await expect(tooltip).toHaveAttribute("dir", "rtl")
  await expect(tooltip).toHaveAttribute("data-side", "right")
  await page.keyboard.press("Escape")
  await expect(tooltip).toBeHidden()
  await region.getByRole("button", { name: "نهاية السطر" }).hover()
  await expect(tooltip).toHaveAttribute("data-side", "left")

  await region.getByRole("combobox", { name: "Language" }).selectOption("en")
  await region.getByRole("button", { name: "Inline Start" }).hover()
  await expect(tooltip).toHaveAttribute("dir", "ltr")
  await expect(tooltip).toHaveAttribute("data-side", "left")
  await region.getByRole("button", { name: "Inline End" }).hover()
  await expect(tooltip).toHaveAttribute("data-side", "right")
})

test("renders the published keyboard shortcut and disabled Button examples", async ({ consumer, page }) => {
  await page.goto(new URL("/tooltip", consumer.url).href)
  const save = page.getByRole("button", { name: "Save Changes S" })
  await save.hover()
  const shortcut = page.getByRole("tooltip", { name: "Save Changes S" })
  await expect(shortcut.getByText("S", { exact: true })).toHaveJSProperty("tagName", "KBD")
  await expect(shortcut).toBeVisible()

  const disabled = page.getByRole("button", { name: "Disabled", exact: true })
  await expect(disabled).toBeDisabled()
  const bounds = await disabled.boundingBox()
  if (!bounds) throw new Error("Expected the disabled Button to have a bounding box")
  await page.mouse.move(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2)
  await expect(page.getByRole("tooltip", { name: "This feature is currently unavailable" })).toBeVisible()
  await expect(disabled).not.toBeFocused()
})
