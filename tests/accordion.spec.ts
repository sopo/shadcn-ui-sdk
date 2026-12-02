import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { expect } from "@playwright/test"

import { test } from "./consumer"

test("the stock CLI installs Accordion at the configured alias and the default section can change", async ({
  consumer,
  page,
  request,
}) => {
  const item = await request.get(consumer.registryUrl + "accordion.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    name: "accordion",
    type: "registry:ui",
    files: expect.arrayContaining([expect.objectContaining({ target: "@ui/accordion.tsx" })]),
  })
  const source = await readFile(join(consumer.directory, "src/design/ui/accordion.tsx"), "utf8")
  expect(source).toContain("@ui-sdk/react/accordion")

  await page.goto(new URL("/accordion", consumer.url).href)
  const demo = page.getByRole("region", { name: "Shipping and returns" })
  const shipping = demo.getByRole("button", { name: "What are your shipping options?" })
  const returns = demo.getByRole("button", { name: "What is your return policy?" })

  await expect(demo.getByRole("region", { name: "What are your shipping options?" })).toBeVisible()
  await expect(returns).toHaveAttribute("aria-expanded", "false")
  await returns.click()
  await expect(shipping).toHaveAttribute("aria-expanded", "false")
  await expect(demo.getByRole("region", { name: "What is your return policy?" })).toBeVisible()
  await returns.click()
  await expect(returns).toHaveAttribute("aria-expanded", "false")
})

test("controlled and multiple accordions update independently through value arrays", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/accordion", consumer.url).href)
  const controlled = page.getByRole("region", { name: "Controlled state" })
  const selected = controlled.getByRole("status")
  const delivery = controlled.getByRole("button", { name: "Delivery address" })
  await expect(selected).toHaveText("Open section: billing")
  await delivery.press("Enter")
  await expect(selected).toHaveText("Open section: delivery")
  await expect(controlled.getByRole("region", { name: "Delivery address" })).toBeVisible()
  await delivery.press("Space")
  await expect(selected).toHaveText("Open section: none")
  await expect(controlled.getByRole("region", { name: "Delivery address" })).toBeHidden()

  const multiple = page.getByRole("region", { name: "Multiple open sections" })
  const notifications = multiple.getByRole("region", { name: "Notification Settings" })
  const privacy = multiple.getByRole("region", { name: "Privacy & Security" })
  await expect(notifications).toBeVisible()
  await multiple.getByRole("button", { name: "Privacy & Security" }).click()
  await expect(privacy).toBeVisible()
  await expect(notifications).toBeVisible()
  await multiple.getByRole("button", { name: "Notification Settings" }).click()
  await expect(notifications).toBeHidden()
  await expect(privacy).toBeVisible()
})

test("Tab and Shift+Tab skip the disabled trigger and it cannot open its section", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/accordion", consumer.url).href)
  const example = page.getByRole("region", { name: "Disabled item" })
  const history = example.getByRole("button", { name: "Can I access my account history?" })
  const premium = example.getByRole("button", { name: "Premium feature information" })
  const email = example.getByRole("button", { name: "How do I update my email address?" })

  await history.focus()
  await page.keyboard.press("Tab")
  await expect(email).toBeFocused()
  await page.keyboard.press("Shift+Tab")
  await expect(history).toBeFocused()

  await expect(premium).toHaveAttribute("disabled", "")
  await expect(premium).toBeDisabled()
  await premium.evaluate((button: HTMLButtonElement) => button.click())
  await expect(premium).toHaveAttribute("aria-expanded", "false")

  await page.keyboard.press("Tab")
  await page.keyboard.press("Enter")
  await expect(example.getByRole("region", { name: "How do I update my email address?" })).toBeVisible()
})

for (const { language, direction, first, second } of [
  {
    language: "en",
    direction: "ltr",
    first: "How do I reset my password?",
    second: "Can I change my subscription plan?",
  },
  {
    language: "ar",
    direction: "rtl",
    first: "كيف يمكنني إعادة تعيين كلمة المرور؟",
    second: "هل يمكنني تغيير خطة الاشتراك الخاصة بي؟",
  },
]) {
  test(`trigger and panel are linked and remain keyboard operable in ${direction}`, async ({
    consumer,
    page,
  }) => {
    await page.goto(new URL("/accordion", consumer.url).href)
    const example = page.getByRole("region", { name: "Text direction" })
    await example.getByRole("combobox", { name: "Language" }).selectOption(language)
    const trigger = example.getByRole("heading", { name: first }).getByRole("button")
    const panel = example.getByRole("region", { name: first })

    await expect(trigger).toHaveCSS("direction", direction)
    await expect(trigger).toHaveAttribute("aria-expanded", "true")
    await expect(trigger).toHaveAttribute("aria-controls", (await panel.getAttribute("id"))!)
    await expect(panel).toHaveAttribute("aria-labelledby", (await trigger.getAttribute("id"))!)

    await trigger.focus()
    await page.keyboard.press("Tab")
    const next = example.getByRole("button", { name: second })
    await expect(next).toBeFocused()
    await page.keyboard.press("Space")
    await expect(next).toHaveAttribute("aria-expanded", "true")
    await expect(panel).toBeHidden()
    await page.keyboard.press("Shift+Tab")
    await expect(trigger).toBeFocused()
  })
}
