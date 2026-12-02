import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { expect } from "@playwright/test"

import { avatarPortraits, avatarTestImage } from "./avatar-portraits"
import { test } from "./consumer"

const portrait = "https://github.com/shadcn.png"

test("the installed Avatar shows its fallback while loading and exposes the loaded image by name", async ({
  consumer,
  page,
  request,
}) => {
  const item = await request.get(consumer.registryUrl + "avatar.json")
  expect(item.ok()).toBe(true)
  expect(await item.json()).toMatchObject({
    name: "avatar",
    type: "registry:ui",
    files: expect.arrayContaining([expect.objectContaining({ target: "@ui/avatar.tsx" })]),
  })
  const installed = await readFile(join(consumer.directory, "src/design/ui/avatar.tsx"), "utf8")
  expect(installed).toContain("@ui-sdk/react/avatar")

  let releaseImage!: () => void
  const pendingImage = new Promise<void>((resolve) => { releaseImage = resolve })
  await page.route(avatarPortraits, async (route) => {
    if (route.request().url() === portrait) await pendingImage
    await route.fulfill(avatarTestImage)
  })
  await page.goto(new URL("/avatar", consumer.url).href, { waitUntil: "domcontentloaded" })
  const basic = page.getByRole("region", { name: "Basic" })
  try {
    await expect(basic.locator('[data-slot="avatar"]')).toHaveAttribute("data-loading-status", "loading")
    await expect(basic.getByText("CN")).toBeVisible()
    await expect(basic.getByRole("img", { name: "@shadcn" })).toHaveCount(0)
  } finally {
    releaseImage()
  }
  await expect(basic.getByRole("img", { name: "@shadcn" })).toBeVisible()
  await expect(basic.getByText("CN")).toBeHidden()

  const fallback = page.getByRole("region", { name: "Fallback" })
  await expect(fallback.locator('[data-slot="avatar"]')).toHaveAttribute("data-loading-status", "error")
  await expect(fallback.getByText("AL", { exact: true })).toBeVisible()
  await expect(fallback.getByRole("img", { name: "Ada Lovelace" })).toHaveCount(0)
})

test("Avatar sizes, badges and group counts follow Vega layout in both directions", async ({
  consumer,
  page,
}) => {
  await page.route(avatarPortraits, (route) => route.fulfill(avatarTestImage))
  await page.goto(new URL("/avatar", consumer.url).href)

  const sizes = page.getByRole("region", { name: "Sizes" }).locator('[data-slot="avatar"]')
  const badges = page.getByRole("region", { name: "Badge" }).locator('[data-slot="avatar-badge"]')
  const groups = page.getByRole("region", { name: "Groups" }).locator('[data-slot="avatar-group"]')
  await expect(sizes).toHaveCount(3)
  await expect(badges).toHaveCount(3)
  await expect(groups).toHaveCount(3)

  for (const [index, size] of [24, 32, 40].entries()) {
    await expect(sizes.nth(index)).toHaveCSS("width", size + "px")
    await expect(sizes.nth(index)).toHaveCSS("height", size + "px")
    await expect(badges.nth(index)).toHaveCSS("width", (8 + 2 * index) + "px")
    await expect(badges.nth(index)).toHaveCSS("bottom", "0px")
    await expect(groups.nth(index).locator('[data-slot="avatar-group-count"]'))
      .toHaveCSS("width", size + "px")
  }

  await expect(badges.first().locator("svg")).toBeHidden()
  await expect(badges.last().locator("svg")).toHaveCSS("width", "8px")

  for (const dir of ["ltr", "rtl"]) {
    await page.locator("html").evaluate((root, direction) => { root.dir = direction }, dir)
    await expect(badges.first()).toHaveCSS(dir === "ltr" ? "right" : "left", "0px")

    const [first, second, count] = await groups.nth(1).locator(":scope > *").evaluateAll((elements) =>
      elements.map((element) => element.getBoundingClientRect().left),
    )
    const sign = dir === "ltr" ? 1 : -1
    expect(second - first).toBe(24 * sign)
    expect(count - second).toBe(24 * sign)
  }
})

test("Avatar composes with the stock Dropdown Menu trigger and returns keyboard focus", async ({
  consumer,
  page,
}) => {
  await page.route(avatarPortraits, (route) => route.fulfill(avatarTestImage))
  await page.goto(new URL("/avatar", consumer.url).href)

  const menuTrigger = page.getByRole("button", { name: "shadcn", exact: true })
  await expect(menuTrigger).toHaveAttribute("aria-haspopup", "menu")
  await menuTrigger.press("Enter")
  const profile = page.getByRole("menuitem", { name: "Profile" })
  await expect(profile).toBeFocused()
  await profile.press("ArrowDown")
  await expect(page.getByRole("menuitem", { name: "Billing" })).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(page.getByRole("menu")).toBeHidden()
  await expect(menuTrigger).toBeFocused()
})
