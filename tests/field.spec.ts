import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { expect } from "@playwright/test"

import { test } from "./consumer"

test("installs Field at the configured UI alias with its stock dependencies", async ({
  consumer,
  request,
}) => {
  const response = await request.get(consumer.registryUrl + "field.json")
  expect(response.ok()).toBe(true)
  expect(await response.json()).toMatchObject({
    name: "field",
    type: "registry:ui",
    registryDependencies: ["label", "separator"],
    files: expect.arrayContaining([expect.objectContaining({ target: "@ui/field.tsx" })]),
  })
  const installed = await readFile(join(consumer.directory, "src/design/ui/field.tsx"), "utf8")
  expect(installed).toContain("@ui-sdk/react/field")
})

test("labels a native input and combines existing help with Field descriptions and errors", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/field", consumer.url).href)
  const example = page.getByRole("region", { name: "Native input" })
  const input = example.getByRole("textbox", { name: "Username" })

  await example.getByText("Username", { exact: true }).click()
  await expect(input).toBeFocused()
  await expect(input).toHaveAccessibleDescription(
    "Use at least three characters. Enter the name you use at work. Username is required.",
  )
  await expect(input).toHaveAttribute("aria-invalid", "true")
  await expect(input).toHaveJSProperty("required", true)
  await expect(example.getByRole("alert")).toHaveText("Username is required.")
  await expect(example.getByRole("textbox", { name: "Display name" })).toHaveAccessibleDescription("")
})

test("data-disabled styles Field without disabling an enabled control", async ({ consumer, page }) => {
  await page.goto(new URL("/field", consumer.url).href)
  const example = page.getByRole("region", { name: "Native input" })

  await expect(example.getByText("Username", { exact: true })).toHaveCSS("opacity", "1")
  await expect(example.getByText("Display name", { exact: true })).toHaveCSS("opacity", "0.5")
  await expect(example.getByRole("textbox", { name: "Display name" })).toBeEnabled()
})

test("a stock shadcn checkbox is activated by its label and reads unique error messages", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/field", consumer.url).href)
  const example = page.getByRole("region", { name: "Validation" })
  const checkbox = example.getByRole("checkbox", { name: "Accept the terms" })

  await expect(checkbox).not.toBeChecked()
  await example.getByText("Accept the terms", { exact: true }).click()
  await expect(checkbox).toBeChecked()
  await expect(checkbox).toHaveAttribute("aria-invalid", "true")
  await expect(checkbox).toHaveAccessibleDescription(
    "Review the terms before continuing. Acceptance is required. Use your organization’s agreement.",
  )
  await expect(example.getByRole("listitem")).toHaveText([
    "Acceptance is required.",
    "Use your organization’s agreement.",
  ])
})

test("the published Select and choice card respond to their labels", async ({ consumer, page }) => {
  await page.goto(new URL("/field", consumer.url).href)
  const select = page.getByRole("combobox", { name: "Department" })
  await expect(select).toHaveAccessibleDescription("Select your department or area of work.")
  await page.getByText("Department", { exact: true }).click()
  await page.getByRole("option", { name: "Engineering" }).click()
  await expect(select).toContainText("Engineering")

  const card = page.getByRole("region", { name: "Choice card" })
  const vm = card.getByRole("radio", { name: /Virtual Machine/ })
  await card.getByText("Virtual Machine", { exact: true }).click()
  await expect(vm).toBeChecked()
  await expect(vm).toHaveAccessibleDescription("Access a cluster to run GPU workloads.")
})

test("published fieldsets are named and retain required and disabled controls", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/field", consumer.url).href)
  const payment = page.getByRole("group", { name: "Payment Method" })
  await expect(payment).toHaveAccessibleDescription("All transactions are secure and encrypted")
  await expect(payment.getByRole("textbox", { name: "Name on Card" })).toHaveJSProperty("required", true)

  const fields = page.getByRole("region", { name: "Field group" })
  const disabled = fields.getByRole("checkbox", { name: "Push notifications", exact: true }).first()
  await expect(disabled).toBeDisabled()
})

test("the documented responsive Field changes with its FieldGroup container", async ({ consumer, page }) => {
  await page.setViewportSize({ width: 330, height: 900 })
  await page.goto(new URL("/field", consumer.url).href)
  const example = page.getByRole("region", { name: "Responsive" })
  const field = example.locator('[data-orientation="responsive"]').filter({ has: page.getByRole("textbox", { name: "Name" }) })

  await expect(field).toHaveCSS("flex-direction", "column")
  await page.setViewportSize({ width: 900, height: 900 })
  await expect(field).toHaveCSS("flex-direction", "row")
})
