import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { expect } from "@playwright/test"

import { test } from "./consumer"

test("installs Toggle at the UI alias with an accessible icon-only button", async ({
  consumer,
  page,
  request,
}) => {
  const item = await request.get(consumer.registryUrl + "toggle.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    name: "toggle",
    type: "registry:ui",
    files: expect.arrayContaining([expect.objectContaining({ target: "@ui/toggle.tsx" })]),
  })
  const installed = await readFile(join(consumer.directory, "src/design/ui/toggle.tsx"), "utf8")
  expect(installed).toContain("@ui-sdk/react/toggle")

  await page.goto(new URL("/toggle", consumer.url).href)
  const favorite = page.getByRole("button", { name: "Favorite", exact: true })
  await expect(favorite).toHaveAttribute("aria-pressed", "true")
  await favorite.click()
  await expect(favorite).toHaveAttribute("aria-pressed", "false")
  await favorite.press("Space")
  await expect(favorite).toHaveAttribute("aria-pressed", "true")
  await favorite.press("Enter")
  await expect(favorite).toHaveAttribute("aria-pressed", "false")
})

test("a consumer controls pressed state through the Toggle change callback", async ({ consumer, page }) => {
  await page.goto(new URL("/toggle", consumer.url).href)
  const controlled = page.getByRole("region", { name: "Controlled" })
  const toggle = controlled.getByRole("button", { name: "Pin" })
  const reset = controlled.getByRole("button", { name: "Clear selection" })

  await expect(toggle).toHaveAttribute("aria-pressed", "false")
  await toggle.click()
  await expect(toggle).toHaveAttribute("aria-pressed", "true")
  await expect(reset).toBeEnabled()
  await reset.click()
  await expect(toggle).toHaveAttribute("aria-pressed", "false")
  await expect(reset).toBeDisabled()
})

test("Vega variants use the consumer theme and disabled toggles ignore activation", async ({ consumer, page }) => {
  await page.goto(new URL("/toggle", consumer.url).href)
  await page.addStyleTag({ content: `:root { --muted: #112233; --input: #445566; }` })

  const text = page.getByRole("region", { name: "With Text" }).getByRole("button", { name: "Toggle italic" })
  const outline = page.getByRole("region", { name: "Outline" }).getByRole("button", { name: "Toggle italic" })
  await expect(text).toHaveText("Italic")
  await expect(text).toHaveCSS("border-top-width", "0px")
  await expect(outline).toHaveCSS("border-top-width", "1px")
  await expect(outline).toHaveCSS("border-top-color", "rgb(68, 85, 102)")

  for (const toggle of [text, outline]) {
    await expect(toggle).toHaveCSS("background-color", "rgba(0, 0, 0, 0)")
    await toggle.press("Space")
    await expect(toggle).toHaveAttribute("aria-pressed", "true")
    await expect(toggle).toHaveCSS("background-color", "rgb(17, 34, 51)")
  }

  const sizes = page.getByRole("region", { name: "Size" })
  await expect(sizes.getByRole("button", { name: "Toggle small" })).toHaveCSS("height", "32px")
  await expect(sizes.getByRole("button", { name: "Toggle default" })).toHaveCSS("height", "36px")
  await expect(sizes.getByRole("button", { name: "Toggle large" })).toHaveCSS("height", "40px")

  const disabled = page.getByRole("region", { name: "Disabled" }).getByRole("button", { name: "Toggle disabled outline" })
  await expect(disabled).toBeDisabled()
  await expect(disabled).toHaveCSS("opacity", "0.5")
  await disabled.press("Enter")
  await disabled.click({ force: true })
  await expect(disabled).toHaveAttribute("aria-pressed", "false")
})
