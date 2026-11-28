import { readFile, writeFile } from "node:fs/promises"
import { join } from "node:path"
import { expect } from "@playwright/test"
import { answerOverwritePrompt, test } from "./consumer"

test("installs and explicitly replaces the namespaced Button without changing the consumer import", async ({
  consumer,
  page,
  request,
}) => {
  const catalog = await request.get(consumer.registryUrl + "registry.json")
  expect(catalog.ok()).toBe(true)
  expect((await catalog.json()).items).toEqual(
    expect.arrayContaining([expect.objectContaining({ name: "button", type: "registry:ui" })]),
  )

  const item = await request.get(consumer.registryUrl + "button.json")
  expect(item.ok()).toBe(true)
  expect((await item.json()).files).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ target: "@ui/button.tsx" }),
      expect.objectContaining({ target: "~/licenses/shadcn-ui.txt" }),
    ]),
  )

  const installedPath = join(consumer.directory, "src/design/ui/button.tsx")
  const installed = await readFile(installedPath, "utf8")
  expect(installed).toContain("@ui-sdk/react/button")
  expect(installed).not.toContain("MIT License")
  const license = await readFile(join(consumer.directory, "licenses/shadcn-ui.txt"), "utf8")
  expect(license).toBe(
    await readFile(new URL("../registry/licenses/shadcn-ui.txt", import.meta.url), "utf8"),
  )
  const { dependencies } = JSON.parse(
    await readFile(join(consumer.directory, "package.json"), "utf8"),
  )
  const lockfile = await readFile(join(consumer.directory, "pnpm-lock.yaml"), "utf8")
  for (const dependency of ["@ui-sdk/react", "@ui-sdk/core"]) {
    expect(dependencies[dependency]).toEqual(expect.any(String))
    expect(lockfile).toContain(`'${dependency}':`)
    const metadata = await readFile(
      join(consumer.directory, "node_modules", dependency, "package.json"),
      "utf8",
    )
    expect(JSON.parse(metadata).name).toBe(dependency)
  }

  const existing = 'export const Button = () => <button>Existing Button</button>\n'
  await writeFile(installedPath, existing)
  await answerOverwritePrompt(consumer.directory, "n")
  expect(await readFile(installedPath, "utf8")).toBe(existing)

  await answerOverwritePrompt(consumer.directory, "y")
  expect(await readFile(installedPath, "utf8")).toBe(installed)

  await page.goto(consumer.url)
  const button = page.getByRole("button", { name: "Count activation" })
  const count = page.getByText("Activations:", { exact: false })
  await expect(count).toHaveText("Activations: 0")
  await button.click()
  await expect(count).toHaveText("Activations: 1")
  await button.press("Enter")
  await expect(count).toHaveText("Activations: 2")
  await button.press("Space")
  await expect(count).toHaveText("Activations: 3")
})
