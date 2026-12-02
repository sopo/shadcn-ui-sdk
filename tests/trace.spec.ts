import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { expect } from "@playwright/test"

import { test } from "./consumer"

test("installs Trace into the configured UI directory and toggles details from the keyboard", async ({
  consumer,
  page,
  request,
}) => {
  const item = await request.get(consumer.registryUrl + "trace.json")
  expect(item.status()).toBe(200)
  expect(await item.json()).toMatchObject({
    name: "trace",
    type: "registry:ui",
    files: expect.arrayContaining([expect.objectContaining({ target: "@ui/trace.tsx" })]),
  })
  const source = await readFile(join(consumer.directory, "src/design/ui/trace.tsx"), "utf8")
  expect(source).toContain("@ui-sdk/react/collapsible")

  await page.goto(new URL("/trace", consumer.url).href)
  const example = page.getByRole("region", { name: "Collapsible", exact: true })
  const trigger = example.getByRole("button", { name: "Ran node --version" })
  const output = example.getByText(/v24\.18\.0/)
  await expect(example.locator("[data-slot=trace-collapsible]")).toHaveCount(1)
  await expect(trigger).toHaveAttribute("data-slot", "trace-collapsible-trigger")
  await expect(trigger).toHaveAttribute("aria-expanded", "false")
  await expect(trigger).not.toHaveAttribute("data-panel-open")
  await expect(output).toBeHidden()
  await trigger.press("Enter")
  await expect(trigger).toBeFocused()
  await expect(trigger).toHaveAttribute("aria-expanded", "true")
  await expect(trigger).toHaveAttribute("data-panel-open", "")
  await expect(output).toBeVisible()
  const panelId = await trigger.getAttribute("aria-controls")
  expect(panelId).toBeTruthy()
  const panel = example.locator(`[id="${panelId}"]`)
  await expect(panel).toHaveAttribute("data-slot", "trace-collapsible-content")
  await expect(panel).toContainText("v24.18.0")
  await trigger.press("Space")
  await expect(trigger).toHaveAttribute("aria-expanded", "false")
  await expect(trigger).not.toHaveAttribute("data-panel-open")
  await expect(output).toBeHidden()
})

test("renders readable status titles and respects reduced motion", async ({ consumer, page }) => {
  await page.goto(new URL("/trace", consumer.url).href)
  const statuses = page.getByRole("region", { name: "Status", exact: true })
  await expect(statuses.getByText("Failed to run pnpm lint", { exact: true })).toBeVisible()
  await expect(statuses.getByText("Run pnpm test", { exact: true })).toBeVisible()

  const running = statuses.getByText("Running pnpm build", { exact: true })
  await expect(running).toHaveCSS("animation-name", "tw-shimmer")
  await page.emulateMedia({ reducedMotion: "reduce" })
  await expect(running).toHaveCSS("animation-name", "none")
  await expect(running).toBeVisible()

  await expect(statuses.getByRole("button")).toHaveCount(0)
  await expect(statuses.locator("[data-slot=trace-icon][aria-hidden=true]")).toHaveCount(4)

  const description = page.getByRole("region", { name: "Description", exact: true })
  const line = description.locator("[data-slot=trace-line]").filter({ hasText: "Ran pnpm test" })
  await expect(line.getByText("14s", { exact: true })).toBeVisible()
  await expect(line).toMatchAriaSnapshot(`
    - text: Ran pnpm test 14s
  `)
})

test("a custom Trace disclosure keeps its styling hooks and keyboard behavior", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/trace", consumer.url).href)
  const example = page.getByRole("region", { name: "Custom disclosure" })
  const trigger = example.getByRole("button", { name: "Show details" })
  await expect(example).toHaveAttribute("data-slot", "trace-collapsible")
  await expect(trigger).toHaveJSProperty("tagName", "SPAN")
  await expect(trigger).toHaveAttribute("data-slot", "trace-collapsible-trigger")
  await expect(trigger).not.toHaveAttribute("type")
  await expect(trigger).toHaveAttribute("aria-expanded", "false")
  await trigger.press("Enter")
  await expect(trigger).toBeFocused()
  await expect(trigger).toHaveAttribute("data-panel-open", "")
  await expect(example.getByText("Custom disclosure details")).toBeVisible()
  await trigger.press("Space")
  await expect(trigger).toHaveAttribute("aria-expanded", "false")
})

test("keeps sibling disclosures independent and preserves nested state when a parent closes", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/trace", consumer.url).href)
  const turn = page.getByRole("region", { name: "Whole Turn" })
  const summary = turn.getByRole("button", { name: "Worked for 2m 4s, 1 command failed" })
  const thought = turn.getByRole("button", { name: "Thought 12s" })
  const commands = turn.getByRole("button", { name: "Ran 2 commands, 1 failed" })
  const failedCommand = turn.getByRole("button", { name: "Failed to run pnpm --version" })

  await expect(summary).toHaveAttribute("aria-expanded", "true")
  await expect(thought).toHaveAttribute("aria-expanded", "false")
  await expect(commands).toHaveAttribute("aria-expanded", "true")
  await thought.press("Space")
  await failedCommand.press("Enter")
  await expect(turn.getByText("command not found: pnpm")).toBeVisible()
  await expect(thought).toHaveAttribute("aria-expanded", "true")
  await commands.press("Space")
  await expect(failedCommand).toBeHidden()
  await expect(thought).toHaveAttribute("aria-expanded", "true")
  await commands.press("Space")
  await expect(failedCommand).toHaveAttribute("aria-expanded", "true")

  await summary.press("Enter")
  await expect(thought).toBeHidden()
  await summary.press("Enter")
  await expect(thought).toHaveAttribute("aria-expanded", "true")
  await expect(failedCommand).toHaveAttribute("aria-expanded", "true")
})

test("the documented controlled row responds to its trigger and the external button", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/trace", consumer.url).href)
  const example = page.getByRole("region", { name: "Open State" })
  const node = example.getByRole("button", { name: "Ran node --version" })
  const pnpm = example.getByRole("button", { name: "Ran pnpm --version" })
  const output = example.getByText(/10\.33\.4/)
  await expect(node).toHaveAttribute("aria-expanded", "true")
  await expect(pnpm).toHaveAttribute("aria-expanded", "false")
  await expect(output).toBeHidden()
  await example.getByRole("button", { name: "Show the pnpm output" }).press("Enter")
  await expect(pnpm).toHaveAttribute("aria-expanded", "true")
  await expect(output).toBeVisible()
  await pnpm.press("Space")
  await expect(example.getByRole("button", { name: "Show the pnpm output" })).toBeVisible()
  await expect(output).toBeHidden()
  await expect(node).toHaveAttribute("aria-expanded", "true")
})

test("line targets preserve link behavior and stock Dialog and Sheet focus return", async ({
  consumer,
  page,
}) => {
  await page.goto(new URL("/trace", consumer.url).href)
  const linkExample = page.getByRole("region", { name: "Link" })
  const localLink = linkExample.getByRole("link", { name: "Read apps/v4/lib/docs.ts" })
  await localLink.press("Enter")
  await expect(page).toHaveURL(/#link$/)
  await expect(page.locator(":target")).toHaveAccessibleName("Link")
  const externalLink = linkExample.getByRole("link", {
    name: "Install Astro | docs.astro.build (opens in a new tab)",
  })
  await expect(externalLink).toHaveAttribute("target", "_blank")
  await expect(externalLink).toHaveAttribute("href", "https://docs.astro.build/en/install-and-setup/")

  const turn = page.getByRole("region", { name: "Whole Turn" })
  await turn.getByRole("link", { name: "Read apps/v4/lib/docs.ts" }).press("Enter")
  await expect(page).toHaveURL(/#turn$/)
  await expect(page.locator(":target")).toHaveAccessibleName("Whole Turn")

  for (const [example, name, detail] of [
    ["Dialog", "Searched the web for cache keys", "Three results were used in the response."],
    ["Sheet", "Explored 4 files", "Files read while preparing the response."],
  ]) {
    const trigger = page.getByRole("region", { name: example, exact: true })
      .getByRole("button", { name, exact: true })
    await trigger.press("Enter")
    const popup = page.getByRole("dialog", { name })
    await expect(popup).toBeVisible()
    await expect(popup).toHaveAccessibleDescription(detail)
    await page.keyboard.press("Escape")
    await expect(popup).toBeHidden()
    await expect(trigger).toBeFocused()
  }
})
