import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { expect } from "@playwright/test"

import { test } from "./consumer"

test("installs Radio Group at the UI alias and selects one option with the keyboard", async ({
  consumer,
  page,
  request,
}) => {
  const item = await request.get(consumer.registryUrl + "radio-group.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    name: "radio-group",
    type: "registry:ui",
    files: expect.arrayContaining([
      expect.objectContaining({ target: "@ui/radio-group.tsx" }),
    ]),
  })
  const installed = await readFile(join(consumer.directory, "src/design/ui/radio-group.tsx"), "utf8")
  expect(installed).toContain("@ui-sdk/react/radio")

  await page.goto(new URL("/radio-group", consumer.url).href)
  const demo = page.getByRole("region", { name: "Radio Group demo" })
  const comfortable = demo.getByRole("radio", { name: "Comfortable" })
  const compact = demo.getByRole("radio", { name: "Compact" })

  await expect(comfortable).toBeChecked()
  await expect(demo.getByRole("radio", { checked: true })).toHaveCount(1)
  await comfortable.press("ArrowDown")
  await expect(compact).toBeFocused()
  await expect(compact).toBeChecked()
  await expect(comfortable).not.toBeChecked()
  await compact.press("ArrowUp")
  await expect(comfortable).toBeFocused()
  await expect(comfortable).toBeChecked()
  await expect(demo.getByRole("radio", { checked: true })).toHaveCount(1)
})

test("describes the controlled choice cards and submits the choice selected by its text", async ({ consumer, page }) => {
  await page.goto(new URL("/radio-group", consumer.url).href)
  const form = page.getByRole("form", { name: "Delivery preferences" })
  const fieldset = form.getByRole("group", { name: "Delivery speed", exact: true })
  const group = fieldset.getByRole("radiogroup", { name: "Delivery speed", exact: true })
  const standard = group.getByRole("radio", { name: "Standard", exact: true })
  const express = group.getByRole("radio", { name: "Express", exact: true })
  const save = form.getByRole("button", { name: "Save" })

  await expect(fieldset).toHaveAccessibleDescription("Choose how quickly your order arrives.")
  await expect(express).toHaveAccessibleDescription("Arrives in 2 business days.")
  await expect(standard).toBeChecked()
  await group.getByText("Arrives in 2 business days.", { exact: true }).click()
  await expect(express).toBeChecked()
  await expect(standard).not.toBeChecked()
  await save.click()
  await expect(form.getByRole("status")).toHaveText("express")

  await form.getByRole("button", { name: "Select standard" }).click()
  await expect(standard).toBeChecked()
  await expect(express).not.toBeChecked()
  await save.click()
  await expect(form.getByRole("status")).toHaveText("standard")
})

test("the reference fieldset and choice cards keep their labels and click targets", async ({ consumer, page }) => {
  await page.goto(new URL("/radio-group", consumer.url).href)
  const fieldset = page.getByRole("group", { name: "Subscription Plan", exact: true })
  const yearly = fieldset.getByRole("radio", { name: "Yearly ($99.99/year)" })
  await expect(fieldset.getByText("Yearly and lifetime plans offer significant savings.")).toBeVisible()
  await fieldset.getByText("Yearly ($99.99/year)", { exact: true }).click()
  await expect(yearly).toBeChecked()

  const cards = page.getByRole("region", { name: "Choice Card" })
  const plus = cards.getByRole("radio", { name: "Plus For individuals and small teams." })
  const pro = cards.getByRole("radio", { name: "Pro For growing businesses." })
  await expect(plus).toBeChecked()
  await cards.getByText("For growing businesses.").click()
  await expect(pro).toBeChecked()
  await expect(plus).not.toBeChecked()
})

test("the reference examples show disabled options and style invalid choices", async ({ consumer, page }) => {
  await page.goto(new URL("/radio-group", consumer.url).href)
  const disabled = page.getByRole("region", { name: "Disabled options" })
  const unavailable = disabled.getByRole("radio", { name: "Disabled" })
  const optionTwo = disabled.getByRole("radio", { name: "Option 2" })
  const optionThree = disabled.getByRole("radio", { name: "Option 3" })
  await expect(unavailable).toBeDisabled()
  await expect(unavailable).toHaveCSS("opacity", "0.5")
  await disabled.getByText("Disabled", { exact: true }).click({ force: true })
  await expect(unavailable).not.toBeChecked()
  await expect(optionTwo).toBeChecked()
  await optionTwo.press("ArrowUp")
  await expect(optionThree).toBeFocused()
  await expect(optionThree).toBeChecked()

  const invalid = page.getByRole("group", { name: "Notification Preferences", exact: true })
  const sms = invalid.getByRole("radio", { name: "SMS only" })
  await expect(sms).toHaveAttribute("aria-invalid", "true")
  await expect(sms).not.toHaveCSS("box-shadow", "none")
  await expect(sms).not.toHaveCSS(
    "border-top-color",
    await optionTwo.evaluate((option) => getComputedStyle(option).borderTopColor),
  )
})
