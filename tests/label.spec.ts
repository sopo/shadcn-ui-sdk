import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { expect } from "@playwright/test"

import { test } from "./consumer"

test("installs editable Label source that names and focuses the configured input", async ({
  consumer,
  page,
  request,
}) => {
  const item = await request.get(consumer.registryUrl + "label.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    name: "label",
    type: "registry:ui",
    files: expect.arrayContaining([expect.objectContaining({ target: "@ui/label.tsx" })]),
  })
  const source = await readFile(join(consumer.directory, "src/design/ui/label.tsx"), "utf8")
  expect(source).toContain('from "@ui-sdk/react/label"')

  await page.goto(new URL("/label", consumer.url).href)
  const label = page.locator("label").getByText("Username", { exact: true })
  const input = page.getByRole("textbox", { name: "Username", exact: true })
  await expect(label).toHaveAttribute("for", "label-demo-username")
  await expect(input).toHaveAttribute("id", "label-demo-username")
  await label.click()
  await expect(input).toBeFocused()
})

test("stock FieldLabel names and focuses its input with the installed Label", async ({ consumer, page }) => {
  await page.goto(new URL("/label", consumer.url).href)
  const example = page.getByRole("region", { name: "Label in Field" })
  const label = example.locator("label").filter({ hasText: "Your email address" })
  const input = example.getByRole("textbox", { name: "Your email address" })
  await expect(label).toHaveAttribute("data-slot", "field-label")
  await expect(label).toHaveAttribute("for", "email")
  await expect(input).toHaveAttribute("id", "email")
  await label.click()
  await expect(input).toBeFocused()
})

test("a wrapped checkbox takes its visible name from the label and toggles on click", async ({ consumer, page }) => {
  await page.goto(new URL("/label", consumer.url).href)
  const example = page.getByRole("region", { name: "Wrapped Checkbox" })
  const checkbox = example.getByRole("checkbox", { name: "Send me updates" })
  const label = example.locator("label").filter({ hasText: "Send me updates" })
  await expect(label).not.toHaveAttribute("for")
  await expect(checkbox).not.toBeChecked()
  await label.getByText("Send me updates", { exact: true }).click()
  await expect(checkbox).toBeChecked()
  await label.getByText("Send me updates", { exact: true }).click()
  await expect(checkbox).not.toBeChecked()
})

test("a disabled peer dims its label and prevents focus in both themes", async ({ consumer, page }) => {
  await page.goto(new URL("/label", consumer.url).href)
  const peer = page.getByRole("region", { name: "Disabled Peer" })
  const input = peer.getByRole("textbox", { name: "Account email" })
  const label = peer.locator("label").filter({ hasText: "Account email" })
  await expect(input).toBeDisabled()

  for (const theme of ["light", "dark"]) {
    await page.locator("html").evaluate((root, theme) => root.classList.toggle("dark", theme === "dark"), theme)
    await expect(label).toHaveCSS("opacity", "0.5")
    await expect(label).toHaveCSS("cursor", "not-allowed")
    await label.click({ force: true })
    await expect(input).not.toBeFocused()
  }
})
