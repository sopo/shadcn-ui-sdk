import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { expect } from "@playwright/test"

import { test } from "./consumer"

test("installs Context Menu into the consumer UI alias and repositions an open menu", async ({
  consumer,
  page,
  request,
}) => {
  const item = await request.get(consumer.registryUrl + "context-menu.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    name: "context-menu",
    type: "registry:ui",
    files: expect.arrayContaining([
      expect.objectContaining({ target: "@ui/context-menu.tsx" }),
    ]),
  })
  const installed = await readFile(join(consumer.directory, "src/design/ui/context-menu.tsx"), "utf8")
  expect(installed).toContain("MenuContextTrigger")

  await page.goto(new URL("/context-menu", consumer.url).href)
  await page.emulateMedia({ reducedMotion: "reduce" })
  const preview = page.getByRole("region", { name: "Preview", exact: true })
  const trigger = preview.getByText("Right click here")
  const menu = page.getByRole("menu")
  const bounds = (await trigger.locator("..").boundingBox())!
  const first = { x: Math.round(bounds.x + 30), y: Math.round(bounds.y + 30) }
  const second = { x: first.x - 12, y: first.y + 36 }

  await page.mouse.click(first.x, first.y, { button: "right" })
  await expect(menu.getByRole("menuitem", { name: /Back/ })).toBeVisible()
  await expect.poll(async () => Math.round((await menu.boundingBox())!.x)).toBe(first.x)
  await expect.poll(async () => Math.round((await menu.boundingBox())!.y)).toBe(first.y + 4)

  await page.mouse.click(second.x, second.y, { button: "right" })
  await expect.poll(async () => Math.round((await menu.boundingBox())!.x)).toBe(second.x)
  await expect.poll(async () => Math.round((await menu.boundingBox())!.y)).toBe(second.y + 4)
})

test("opens from the keyboard, skips activation of disabled items and restores focus on Escape", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/context-menu", consumer.url).href)
  const preview = page.getByRole("region", { name: "Preview", exact: true })
  const trigger = preview.getByText("Right click here").locator("..")
  const menu = page.getByRole("menu")
  await expect(trigger).toBeVisible()
  await page.keyboard.press("Tab")
  await expect(trigger).toBeFocused()
  await page.keyboard.press("Shift+F10")
  await expect(menu.getByRole("menuitem", { name: /^Back/ })).toBeFocused()
  await expect(menu.getByText("⌘[", { exact: true })).toBeVisible()

  await page.keyboard.press("ArrowDown")
  const forward = menu.getByRole("menuitem", { name: /^Forward/ })
  await expect(forward).toBeFocused()
  await expect(forward).toHaveAttribute("aria-disabled", "true")
  await page.keyboard.press("Enter")
  await expect(menu).toBeVisible()

  await page.keyboard.press("Escape")
  await expect(menu).toBeHidden()
  await expect(trigger).toBeFocused()
  await trigger.click({ button: "right" })
  await expect(menu).toBeVisible()
  await page.mouse.click(1, 1)
  await expect(menu).toBeHidden()
})

test.describe("touch", () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } })

  test("opens at a long press on a touch screen", async ({ consumer, page, context }) => {
    await page.goto(new URL("/context-menu", consumer.url).href)
    const preview = page.getByRole("region", { name: "Preview", exact: true })
    const target = preview.getByText("Long press here")
    await expect(target).toBeVisible()
    const bounds = (await target.boundingBox())!
    const point = { x: Math.round(bounds.x + bounds.width / 2), y: Math.round(bounds.y + bounds.height / 2) }
    const session = await context.newCDPSession(page)
    await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [point] })
    try {
      await expect(page.getByRole("menuitem", { name: /^Back/ })).toBeVisible()
    } finally {
      await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] })
      await session.detach()
    }
    await expect(page.getByRole("menu")).toBeVisible()
  })
})

test("toggles a checkbox without a value and updates only the chosen radio group", async ({ consumer, page }) => {
  await page.goto(new URL("/context-menu", consumer.url).href)
  await page.getByRole("region", { name: "Checkboxes", exact: true })
    .getByText("Right click here").click({ button: "right" })
  const urls = page.getByRole("menuitemcheckbox", { name: "Show Full URLs" })
  const bookmarks = page.getByRole("menuitemcheckbox", { name: "Show Bookmarks Bar" })
  await expect(urls).toHaveAttribute("aria-checked", "false")
  await expect(bookmarks).toHaveAttribute("aria-checked", "true")
  await urls.click()
  await expect(urls).toHaveAttribute("aria-checked", "true")
  await expect(bookmarks).toHaveAttribute("aria-checked", "true")
  await page.keyboard.press("Escape")

  await page.getByRole("region", { name: "Radio", exact: true })
    .getByText("Right click here").click({ button: "right" })
  const light = page.getByRole("menuitemradio", { name: "Light" })
  const dark = page.getByRole("menuitemradio", { name: "Dark" })
  const pedro = page.getByRole("menuitemradio", { name: "Pedro Duarte" })
  await expect(light).toHaveAttribute("aria-checked", "true")
  await dark.click()
  await expect(dark).toHaveAttribute("aria-checked", "true")
  await expect(light).toHaveAttribute("aria-checked", "false")
  await expect(pedro).toHaveAttribute("aria-checked", "true")
})

for (const { region, caption, submenu, child, openKey, closeKey } of [
  { region: "Submenu", caption: "Right click here", submenu: "More Tools", child: "Save Page...", openKey: "ArrowRight", closeKey: "ArrowLeft" },
  { region: "RTL", caption: "انقر بزر الماوس الأيمن هنا", submenu: "المزيد من الأدوات", child: "حفظ الصفحة...", openKey: "ArrowLeft", closeKey: "ArrowRight" },
]) {
  test(`navigates the ${region} submenu in its reading direction`, async ({ consumer, page }) => {
    await page.goto(new URL("/context-menu", consumer.url).href)
    const trigger = page.getByRole("region", { name: region, exact: true }).getByText(caption).locator("..")
    await trigger.press("Shift+F10")
    const parent = page.getByRole("menuitem", { name: submenu, exact: true })
    await expect(parent).toBeVisible()
    await page.keyboard.press(region === "RTL" ? "ArrowDown" : "m")
    await expect(parent).toBeFocused()
    await page.keyboard.press(openKey)
    const firstChild = page.getByRole("menuitem", { name: child, exact: true })
    await expect(firstChild).toBeFocused()
    await page.keyboard.press(closeKey)
    await expect(firstChild).toBeHidden()
    await expect(parent).toBeFocused()
    await page.keyboard.press("Escape")
    await expect(trigger).toBeFocused()
  })
}

test("uses the consumer's popover and destructive theme tokens", async ({ consumer, page }) => {
  await page.goto(new URL("/context-menu", consumer.url).href)
  await page.addStyleTag({ content: ":root { --popover: #112233; --destructive: #dd2244; }" })
  await page.getByRole("region", { name: "Destructive", exact: true })
    .getByText("Right click here").click({ button: "right" })
  const deletion = page.getByRole("menuitem", { name: "Delete", exact: true })
  await expect(page.getByRole("menu")).toHaveCSS("background-color", "rgb(17, 34, 51)")
  await expect(deletion).toHaveCSS("color", "rgb(221, 34, 68)")
  await deletion.hover()
  await expect(deletion).toHaveCSS("color", "rgb(221, 34, 68)")
})

test("keeps an explicit submenu portal mounted in its supplied host and returns focus after selection", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/context-menu", consumer.url).href)
  const trigger = page.getByText("Open targeted menu", { exact: true })
  await trigger.press("Shift+F10")
  const parent = page.getByRole("menuitem", { name: "More actions" })
  await expect(parent).toBeFocused()
  const submenu = page.getByTestId("submenu-container").locator('[data-slot="context-menu-sub-content"]')
  await expect(submenu).toBeAttached()
  await expect(submenu).toBeHidden()

  await page.keyboard.press("ArrowRight")
  const action = submenu.getByRole("menuitem", { name: "Select action" })
  await expect(action).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(page.getByText("Selections: 1")).toBeVisible()
  await expect(submenu).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("uses the document body for an explicit submenu portal without a container", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/context-menu", consumer.url).href)
  const trigger = page.getByText("Open default portal menu", { exact: true })
  await trigger.press("Shift+F10")
  const parent = page.getByRole("menuitem", { name: "More actions" })
  await expect(parent).toBeFocused()
  await page.keyboard.press("ArrowRight")

  const submenu = page.locator('body > [data-slot="context-menu-sub-content"]')
  const action = submenu.getByRole("menuitem", { name: "Select action" })
  await expect(action).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(submenu).toBeHidden()
  await expect(parent).toBeFocused()
})

test("activates a rendered button's click and menu selection handlers once per key press", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/context-menu", consumer.url).href)
  const trigger = page.getByText("Open targeted menu", { exact: true })
  const action = page.getByRole("menuitem", { name: "Select button action" })

  for (const [key, count] of [["Enter", 1], ["Space", 2]] as const) {
    await trigger.press("Shift+F10")
    await page.keyboard.press("ArrowRight")
    await page.keyboard.press("ArrowDown")
    await expect(action).toBeFocused()
    await page.keyboard.press(key)
    await expect(action).toBeHidden()
    await expect(page.getByText(`Button clicks: ${count}, selections: ${count}`)).toBeVisible()
    await expect(trigger).toBeFocused()
  }
})
