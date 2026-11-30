import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { expect } from "@playwright/test"

import { test } from "./consumer"

test("installs Checkbox at the configured UI alias and submits its controlled value", async ({
  consumer,
  page,
  request,
}) => {
  const item = await request.get(consumer.registryUrl + "checkbox.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    name: "checkbox",
    type: "registry:ui",
    files: expect.arrayContaining([expect.objectContaining({ target: "@ui/checkbox.tsx" })]),
  })
  const installed = await readFile(join(consumer.directory, "src/design/ui/checkbox.tsx"), "utf8")
  expect(installed).toContain("@ui-sdk/react/checkbox")

  await page.goto(consumer.url)
  const checkbox = page.getByRole("checkbox", { name: "Receive product updates" })

  await expect(checkbox).toHaveAccessibleDescription("Receive a monthly email about new features.")
  await expect(checkbox).not.toBeChecked()
  await page.getByText("Receive product updates", { exact: true }).click()
  await expect(checkbox).toBeChecked()

  await checkbox.press("Space")
  await expect(checkbox).not.toBeChecked()
  await checkbox.click()
  await expect(checkbox).toBeChecked()

  const submitted = await checkbox.evaluate((control) => {
    const form = control.closest("form")
    if (!form) throw new Error("Expected Checkbox to be inside a form")

    let value: FormDataEntryValue | null | undefined
    form.addEventListener("submit", () => {
      value = new FormData(form).get("updates")
    }, { once: true })
    form.requestSubmit()
    return value
  })
  expect(submitted).toBe("monthly")
})

test("the installed Checkbox draws and retracts its mark and respects reduced motion", async ({
  consumer,
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.goto(consumer.url)
  const checkbox = page.getByRole("checkbox", { name: "Receive product updates" })
  const mark = checkbox.locator("svg")

  await expect(mark).toHaveCSS("transition-property", "stroke-dashoffset")
  await expect(mark).toHaveCSS("stroke-dashoffset", "24px")
  await checkbox.press("Space")
  await expect(mark).toHaveCSS("stroke-dashoffset", "0px")
  await checkbox.click()
  await expect(mark).toHaveCSS("stroke-dashoffset", "24px")

  await page.emulateMedia({ reducedMotion: "reduce" })
  await expect(mark).toHaveCSS("transition-duration", "0s")
  await checkbox.press("Space")
  await expect(checkbox).toBeChecked()
  await expect(mark).toHaveCSS("stroke-dashoffset", "0px")
})

test("row selection reflects partial selection and skips a disabled row", async ({ consumer, page }) => {
  await page.goto(consumer.url)

  const table = page.getByRole("table", { name: "Project members" })
  const all = table.getByRole("checkbox", { name: "Select all members" })
  const olivia = table.getByRole("checkbox", { name: "Select Olivia Martin" })
  const noah = table.getByRole("checkbox", { name: "Select Noah Williams" })
  const emma = table.getByRole("checkbox", { name: "Select Emma Wilson" })

  await expect(all).toHaveAttribute("aria-checked", "mixed")
  await expect(olivia).toBeChecked()
  await expect(noah).not.toBeChecked()
  await expect(emma).toBeDisabled()
  await expect(emma).toHaveCSS("opacity", "0.5")

  await all.press("Space")
  await expect(all).toBeChecked()
  await expect(noah).toBeChecked()
  await expect(emma).not.toBeChecked()

  await noah.click()
  await expect(all).toHaveAttribute("aria-checked", "mixed")
  await olivia.click()
  await expect(all).not.toBeChecked()
})

test("mixed Checkbox uses the consumer's primary colors in dark mode", async ({ consumer, page }) => {
  await page.goto(consumer.url)
  await page.evaluate(() => document.documentElement.classList.add("dark"))

  const mixed = page.getByRole("checkbox", { name: "Select all members" })
  const { background, foreground } = await mixed.evaluate((checkbox) => {
    const probe = document.createElement("span")
    probe.style.backgroundColor = "var(--primary)"
    probe.style.color = "var(--primary-foreground)"
    checkbox.after(probe)
    const { backgroundColor: background, color: foreground } = getComputedStyle(probe)
    probe.remove()
    return { background, foreground }
  })

  await expect(mixed).toHaveAttribute("aria-checked", "mixed")
  await expect(mixed).toHaveCSS("background-color", background)
  await expect(mixed).toHaveCSS("color", foreground)
})

test("invalid Checkbox uses the consumer's destructive theme color", async ({ consumer, page }) => {
  await page.goto(consumer.url)
  const invalid = page.getByRole("checkbox", { name: "Accept terms and conditions" })

  for (const dark of [false, true]) {
    await page.evaluate((dark) => document.documentElement.classList.toggle("dark", dark), dark)
    const destructive = await invalid.evaluate((checkbox, dark) => {
      const probe = document.createElement("span")
      probe.style.color = dark
        ? "color-mix(in oklab, var(--destructive) 50%, transparent)"
        : "var(--destructive)"
      checkbox.after(probe)
      const color = getComputedStyle(probe).color
      probe.remove()
      return color
    }, dark)

    await expect(invalid).toHaveAttribute("aria-invalid", "true")
    await expect(invalid).toHaveCSS("border-color", destructive)
    await expect(invalid).not.toHaveCSS("box-shadow", "none")
  }
})
