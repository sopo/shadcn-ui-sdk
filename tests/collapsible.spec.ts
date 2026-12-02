import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { expect } from "@playwright/test"

import { test } from "./consumer"

test("installs Collapsible and toggles the controlled order details from a composed button", async ({
  consumer,
  page,
  request,
}) => {
  const item = await request.get(consumer.registryUrl + "collapsible.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    name: "collapsible",
    type: "registry:ui",
    files: expect.arrayContaining([expect.objectContaining({ target: "@ui/collapsible.tsx" })]),
  })
  const source = await readFile(join(consumer.directory, "src/design/ui/collapsible.tsx"), "utf8")
  expect(source).toContain("@ui-sdk/react/collapsible")

  await page.goto(new URL("/collapsible", consumer.url).href)
  const demo = page.getByRole("region", { name: "Order details" })
  const trigger = demo.getByRole("button", { name: "Toggle details" })
  const details = demo.getByText("Shipping address")

  await expect(trigger).toHaveAttribute("aria-expanded", "false")
  await expect(details).toBeHidden()
  await trigger.press("Enter")
  await expect(trigger).toHaveAttribute("aria-expanded", "true")
  await expect(trigger).toBeFocused()
  await expect(details).toBeVisible()
  const panel = demo.locator("[data-slot=collapsible-content]")
  await expect(panel).toHaveAttribute("id", /.+/)
  await expect(trigger).toHaveAttribute("aria-controls", (await panel.getAttribute("id"))!)

  await trigger.press("Space")
  await expect(details).toBeHidden()
  await trigger.click()
  await expect(details).toBeVisible()
  await trigger.click()
  await expect(trigger).toHaveAttribute("aria-expanded", "false")
  await expect(details).toBeHidden()
})

test("nested file-tree disclosures open independently and closed folders are skipped by Tab", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/collapsible", consumer.url).href)
  const tree = page.getByRole("region", { name: "File tree" })
  const components = tree.getByRole("button", { name: "components" })
  const ui = tree.getByRole("button", { name: "ui", exact: true })
  const lib = tree.getByRole("button", { name: "lib", exact: true })
  const buttonFile = tree.getByRole("button", { name: "button.tsx" })
  const utilsFile = tree.getByRole("button", { name: "utils.ts" })

  await components.press("Enter")
  await expect(components.locator("svg").first()).toHaveCSS("rotate", "90deg")
  await page.keyboard.press("Tab")
  await expect(ui).toBeFocused()
  await expect(buttonFile).toBeHidden()
  await ui.press("Space")
  await page.keyboard.press("Tab")
  await expect(buttonFile).toBeFocused()

  await lib.click()
  await expect(utilsFile).toBeVisible()
  await expect(buttonFile).toBeVisible()

  await components.click()
  await expect(components).toHaveAttribute("aria-expanded", "false")
  await expect(ui).toBeHidden()
  await expect(buttonFile).toBeHidden()
  await expect(utilsFile).toBeVisible()
  await page.keyboard.press("Tab")
  await expect(lib).toBeFocused()
})

test("the Basic and Settings examples preserve the reference trigger styling and panel layout", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/collapsible", consumer.url).href)
  const basic = page.getByRole("region", { name: "Basic" })
  const productDetails = basic.getByRole("button", { name: "Product details" })
  const chevron = productDetails.locator("svg")
  await productDetails.click()
  await expect(chevron).toHaveCSS("rotate", "180deg")
  await expect(basic.getByRole("button", { name: "Learn More" })).toBeVisible()
  await productDetails.click()
  await expect(chevron).toHaveCSS("rotate", "none")

  const settings = page.getByRole("region", { name: "Settings panel" })
  const toggle = settings.getByRole("button", { name: "Toggle additional radius settings" })
  const radius = settings.getByRole("textbox", { name: "Additional radius X" })
  await expect(radius).toBeHidden()
  await toggle.click()
  await expect(toggle).toHaveAttribute("aria-expanded", "true")
  await expect(radius).toHaveValue("0")
  await toggle.click()
  await expect(radius).toBeHidden()
})
