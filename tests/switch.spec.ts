import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { expect } from "@playwright/test"

import { test } from "./consumer"

test("installs Switch at the UI alias and includes its controlled value in native form data", async ({
  consumer,
  page,
  request,
}) => {
  const item = await request.get(consumer.registryUrl + "switch.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    name: "switch",
    type: "registry:ui",
    files: expect.arrayContaining([expect.objectContaining({ target: "@ui/switch.tsx" })]),
  })
  const installed = await readFile(join(consumer.directory, "src/design/ui/switch.tsx"), "utf8")
  expect(installed).toContain("@ui-sdk/react/switch")

  await page.goto(new URL("/switch", consumer.url).href)
  const form = page.getByRole("form", { name: "Notification preferences" })
  const updates = form.getByRole("switch", { name: "Product updates" })
  const submit = form.getByRole("button", { name: "Save" })
  const submitted = form.getByRole("status")

  await expect(updates).not.toBeChecked()
  await submit.click()
  await expect(submitted).toHaveText("No updates")

  await form.getByText("Product updates", { exact: true }).click()
  await expect(updates).toBeChecked()
  await updates.press("Space")
  await expect(updates).not.toBeChecked()
  await updates.click()
  await expect(updates).toBeChecked()

  await submit.click()
  await expect(submitted).toHaveText("weekly")

  await form.getByRole("button", { name: "Turn off product updates" }).click()
  await expect(updates).not.toBeChecked()
  await submit.click()
  await expect(submitted).toHaveText("No updates")

  const security = form.getByRole("switch", { name: "Security alerts" })
  await expect(security).toBeChecked()
  await security.press("Space")
  await expect(security).not.toBeChecked()
  await form.getByRole("button", { name: "Reset" }).click()
  await expect(security).toBeChecked()
})

test("animates thumb travel and stretch in both directions and honors reduced motion", async ({ consumer, page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.goto(new URL("/switch", consumer.url).href)
  const toggle = page.getByRole("switch", { name: "Product updates" })
  const thumb = toggle.locator('[data-slot="switch-thumb"]')

  const toggleAndMeasure = () => thumb.evaluate(async (element) => {
    const control = element.closest("button")
    if (!control) throw new Error("Expected the Switch thumb to be inside a button")

    const initial = element.getBoundingClientRect()
    let widest = initial.width
    let hasTravelTransition = false
    control.click()

    const start = performance.now()
    await new Promise<void>((resolve) => {
      const sample = (now: number) => {
        widest = Math.max(widest, element.getBoundingClientRect().width)
        hasTravelTransition ||= element.getAnimations().some(
          (animation) => animation instanceof CSSTransition && animation.transitionProperty === "translate",
        )
        if (now - start >= 250) resolve()
        else requestAnimationFrame(sample)
      }
      requestAnimationFrame(sample)
    })
    const final = element.getBoundingClientRect()

    return {
      travel: final.x - initial.x,
      stretch: widest / initial.width,
      finalWidth: final.width,
      hasTravelTransition,
    }
  })

  const on = await toggleAndMeasure()
  await expect(toggle).toBeChecked()
  expect(on.travel).toBeCloseTo(14)
  expect(on.hasTravelTransition).toBe(true)
  expect(on.stretch).toBeGreaterThan(1.1)
  expect(on.finalWidth).toBeCloseTo(16)

  const off = await toggleAndMeasure()
  await expect(toggle).not.toBeChecked()
  expect(off.travel).toBeCloseTo(-14)
  expect(off.hasTravelTransition).toBe(true)
  expect(off.stretch).toBeGreaterThan(1.1)
  expect(off.finalWidth).toBeCloseTo(16)

  await page.emulateMedia({ reducedMotion: "reduce" })
  const reduced = await toggleAndMeasure()
  await expect(toggle).toBeChecked()
  expect(reduced.travel).toBeCloseTo(14)
  expect(reduced.hasTravelTransition).toBe(false)
  expect(reduced.stretch).toBe(1)
})

test("the reference examples preserve card activation, disabled and invalid styling, and size variants", async ({
  consumer,
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto(new URL("/switch", consumer.url).href)

  const airplane = page.getByRole("switch", { name: "Airplane Mode" })
  await expect(airplane).not.toBeChecked()
  await expect(airplane).toHaveCSS("width", "32px")
  await page.getByText("Airplane Mode").click()
  await expect(airplane).toBeChecked()

  const description = page.getByRole("switch", { name: "Share across devices", exact: true })
  await page.getByText("Share across devices", { exact: true }).first().click()
  await expect(description).toBeChecked()

  const card = page.getByRole("switch", { name: /Enable notifications/ })
  await expect(card).toBeChecked()
  await page.getByText("Receive notifications when focus mode is enabled or disabled.").click()
  await expect(card).not.toBeChecked()

  const disabled = page.getByRole("switch", { name: "Disabled", exact: true })
  await expect(disabled).toBeDisabled()
  await expect(disabled).toHaveCSS("opacity", "0.5")
  await page.getByText("Disabled", { exact: true }).click({ force: true })
  await expect(disabled).not.toBeChecked()

  const invalid = page.getByRole("switch", { name: "Accept terms and conditions" })
  await expect(invalid).toHaveAttribute("aria-invalid", "true")
  await expect(invalid).not.toHaveCSS("border-top-color", "rgba(0, 0, 0, 0)")

  const small = page.getByRole("switch", { name: "Small" })
  const normal = page.getByRole("switch", { name: "Default" })
  await expect(small).toHaveCSS("width", "24px")
  await expect(small).toHaveCSS("height", "14px")
  await expect(normal).toHaveCSS("width", "32px")
  await expect(small.locator('[data-slot="switch-thumb"]')).toHaveCSS("width", "12px")
  await expect(normal.locator('[data-slot="switch-thumb"]')).toHaveCSS("width", "16px")
})

test("the RTL thumb starts on the right and moves left when checked", async ({ consumer, page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto(new URL("/switch", consumer.url).href)
  const toggle = page.getByRole("switch", { name: "المشاركة عبر الأجهزة" })
  const thumb = toggle.locator('[data-slot="switch-thumb"]')
  const initial = await thumb.boundingBox()
  const track = await toggle.boundingBox()
  if (!initial || !track) throw new Error("Expected the Switch track and thumb to be visible")

  expect(initial.x + initial.width).toBeCloseTo(track.x + track.width - 1)
  await toggle.press("Space")
  await expect(toggle).toBeChecked()
  const checked = await thumb.boundingBox()
  if (!checked) throw new Error("Expected the checked Switch thumb to be visible")
  expect(checked.x).toBeCloseTo(track.x + 1)
})
