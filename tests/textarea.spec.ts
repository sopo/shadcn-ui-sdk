import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { expect } from "@playwright/test"

import { test } from "./consumer"

test("installs Textarea at the UI alias and submits controlled multiline text through a native form", async ({
  consumer,
  page,
  request,
}) => {
  const item = await request.get(consumer.registryUrl + "textarea.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    name: "textarea",
    type: "registry:ui",
    files: expect.arrayContaining([expect.objectContaining({ target: "@ui/textarea.tsx" })]),
  })
  const installed = await readFile(join(consumer.directory, "src/design/ui/textarea.tsx"), "utf8")
  expect(installed).toContain("@ui-sdk/react/textarea")

  await page.goto(new URL("/textarea", consumer.url).href)
  const form = page.getByRole("form", { name: "Feedback form" })
  const feedback = form.getByRole("textbox", { name: "Feedback" })
  const submitted = form.getByRole("status")

  await expect(feedback).toHaveJSProperty("tagName", "TEXTAREA")
  await expect(feedback).toHaveJSProperty("rows", 4)
  await expect(feedback).toHaveAccessibleDescription("Share your feedback in as many lines as you need.")
  await expect(feedback).toHaveValue("Draft feedback")
  await form.getByText("Feedback", { exact: true }).click()
  await expect(feedback).toBeFocused()

  await form.getByRole("button", { name: "Focus feedback" }).click()
  await expect(feedback).toBeFocused()

  await feedback.fill("First line")
  await feedback.press("End")
  await feedback.press("Enter")
  await page.keyboard.type("Second line")
  await expect(feedback).toHaveValue("First line\nSecond line")
  await expect(submitted).toHaveText("No feedback submitted")
  await form.getByRole("button", { name: "Send feedback" }).click()
  await expect(submitted).toHaveJSProperty("textContent", "First line\nSecond line")

  await form.getByRole("button", { name: "Clear feedback" }).click()
  await expect(feedback).toHaveValue("")
})

test("the reference examples support stock fields and buttons, state styles, and RTL input", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/textarea", consumer.url).href)

  const demo = page.getByRole("region", { name: "Default", exact: true }).getByRole("textbox")
  const form = page.getByRole("form", { name: "Feedback form" })
  const fourRows = form.getByRole("textbox", { name: "Feedback" })
  const defaultHeight = await demo.evaluate((element) => element.clientHeight)
  expect(await fourRows.evaluate((element) => element.clientHeight)).toBeGreaterThan(defaultHeight)

  const field = page.getByRole("region", { name: "Field", exact: true })
  const message = field.getByRole("textbox", { name: "Message" })
  await field.getByText("Message", { exact: true }).click()
  await expect(message).toBeFocused()

  const disabled = page.getByRole("region", { name: "Disabled", exact: true }).getByRole("textbox")
  await expect(disabled).toBeDisabled()
  await expect(disabled).toHaveCSS("opacity", "0.5")

  const invalid = page.getByRole("region", { name: "Invalid", exact: true }).getByRole("textbox")
  await expect(invalid).toHaveAttribute("aria-invalid", "true")
  const lightBorder = await message.evaluate((element) => getComputedStyle(element).borderColor)
  await expect(invalid).not.toHaveCSS("border-color", lightBorder)
  await expect(demo).toHaveCSS("background-color", "rgba(0, 0, 0, 0)")

  await page.evaluate(() => document.documentElement.classList.add("dark"))
  await expect(demo).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)")
  const darkBorder = await message.evaluate((element) => getComputedStyle(element).borderColor)
  await expect(invalid).not.toHaveCSS("border-color", darkBorder)

  const button = page.getByRole("region", { name: "Button", exact: true })
  await button.getByRole("textbox").fill("Hello")
  await button.getByRole("textbox").press("Tab")
  await expect(button.getByRole("button", { name: "Send message" })).toBeFocused()

  const rtl = page.getByRole("region", { name: "RTL", exact: true })
  const arabic = rtl.getByRole("textbox", { name: "التعليقات" })
  await expect(arabic).toHaveCSS("direction", "rtl")
  await arabic.fill("السطر الأول\nالسطر الثاني")
  await expect(arabic).toHaveValue("السطر الأول\nالسطر الثاني")
})
