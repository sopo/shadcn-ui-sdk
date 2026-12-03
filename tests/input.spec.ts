import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { expect } from "@playwright/test"

import { test } from "./consumer"

test("installs Input at the UI alias and submits a controlled value through a native form", async ({
  consumer,
  page,
  request,
}) => {
  const item = await request.get(consumer.registryUrl + "input.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    name: "input",
    type: "registry:ui",
    files: expect.arrayContaining([expect.objectContaining({ target: "@ui/input.tsx" })]),
  })

  const installed = await readFile(join(consumer.directory, "src/design/ui/input.tsx"), "utf8")
  expect(installed).toContain("@ui-sdk/react/input")

  await page.goto(new URL("/input", consumer.url).href)
  const form = page.getByRole("form", { name: "Contact form" })
  const email = form.getByRole("textbox", { name: "Email" })

  await expect(email).toHaveJSProperty("tagName", "INPUT")
  await expect(email).toHaveAttribute("type", "email")
  await expect(email).toHaveValue("draft@example.com")
  await form.getByText("Email", { exact: true }).click()
  await expect(email).toBeFocused()
  await email.fill("ada@example.com")
  await email.press("Enter")
  await expect(form.getByRole("status")).toHaveText("ada@example.com")
})

test("preserves disabled, required, and invalid states from the Base UI examples", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/input", consumer.url).href)

  const disabled = page.getByRole("region", { name: "Disabled" }).getByRole("textbox", { name: "Email" })
  await expect(disabled).toBeDisabled()

  const required = page.getByRole("textbox", { name: /Required Field/ })
  await expect(required).toHaveJSProperty("required", true)
  await expect(required.and(page.locator(":invalid"))).toBeVisible()
  await required.fill("Provided")
  await expect(required.and(page.locator(":valid"))).toBeVisible()

  const invalid = page.getByRole("textbox", { name: "Invalid Input" })
  await expect(invalid).toHaveAttribute("aria-invalid", "true")
})

test("preserves decimal editing with a controlled numeric value", async ({ consumer, page }) => {
  await page.goto(new URL("/input", consumer.url).href)
  const amount = page.getByRole("spinbutton", { name: "Amount" })

  await amount.fill("1.0")
  await amount.press("End")
  await amount.press("5")

  await expect(amount).toHaveValue("1.05")
})

test("opens the native file chooser and styles its button with the active theme", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/input", consumer.url).href)
  const file = page.getByLabel("Picture")
  const [chooser] = await Promise.all([page.waitForEvent("filechooser"), file.click()])
  await chooser.setFiles({
    name: "portrait.png",
    mimeType: "image/png",
    buffer: Buffer.from("example"),
  })
  await expect(file).toHaveValue(/portrait\.png$/)

  const fileButtonStyles = () => file.evaluate((input) => {
    const button = getComputedStyle(input, "::file-selector-button")
    return {
      color: button.color,
      transparent: button.backgroundColor === "rgba(0, 0, 0, 0)",
      matchesField: button.color === getComputedStyle(input).color,
    }
  })
  const light = await fileButtonStyles()
  expect(light).toMatchObject({ transparent: true, matchesField: true })
  await page.locator("html").evaluate((html) => html.classList.add("dark"))
  await expect.poll(fileButtonStyles).toMatchObject({ transparent: true, matchesField: true })
  expect((await fileButtonStyles()).color).not.toBe(light.color)
})

test("composes a rendered input and preserves refs and native validation", async ({ consumer, page }) => {
  await page.goto(new URL("/input", consumer.url).href)
  const form = page.getByRole("form", { name: "Contact form" })
  const email = form.getByRole("textbox", { name: "Email" })

  await expect(email).toHaveAttribute("inputmode", "email")
  await form.getByRole("button", { name: "Focus email" }).click()
  await expect(email).toBeFocused()

  await email.clear()
  await form.getByRole("button", { name: "Save email" }).click()
  await expect(email).toBeFocused()
  await expect(form.getByRole("status")).toHaveText("No email submitted")
})

test("stock Input Group focuses the input on add-on click and displays its keyboard focus ring", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/input", consumer.url).href)
  const example = page.getByRole("region", { name: "Input Group" })
  const group = example.locator('[data-slot="input-group"]')
  const url = example.getByRole("textbox", { name: "Website URL" })

  const restingShadow = await group.evaluate((element) => getComputedStyle(element).boxShadow)
  await group.getByText("https://", { exact: true }).click()
  await expect(url).toBeFocused()

  await url.press("Tab")
  await page.keyboard.press("Shift+Tab")
  await expect(url).toBeFocused()
  await expect(group).not.toHaveCSS("box-shadow", restingShadow)
})
