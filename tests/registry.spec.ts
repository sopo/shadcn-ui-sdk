import { execFile } from "node:child_process"
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises"
import { join } from "node:path"
import { promisify } from "node:util"
import { expect, test } from "@playwright/test"

const run = promisify(execFile)
const output = "public/r"

test("the stock build publishes Blocks and removes retired payloads", async () => {
  await mkdir(output, { recursive: true })
  const retiredPayload = join(output, "retired-registry-test-item.json")
  await writeFile(retiredPayload, "{}\n", { flag: "w" })
  await run("pnpm", ["run", "build"])

  const source = JSON.parse(await readFile("registry/blocks/registry.json", "utf8"))
  const built = JSON.parse(await readFile(join(output, "registry.json"), "utf8"))
  expect(built.name).toBe("ui-sdk")
  expect(built.items.map(({ name }: { name: string }) => name)).toEqual(
    source.items.map(({ name }: { name: string }) => name),
  )
  const files = ["registry.json"]
  for (const item of built.items) {
    expect(item.type).toBe("registry:block")
    files.push(`${item.name}.json`)
  }
  expect((await readdir(output)).filter((file) => file.endsWith(".json")).sort()).toEqual(files.sort())
})

test("the consumer fixture uses the official shadcn UI SDK base", async () => {
  const config = JSON.parse(await readFile("fixtures/consumer/components.json", "utf8"))
  expect(config.style).toMatch(/^ui-sdk-/)
  expect(config.aliases.ui).toBe("@/design/ui")
})
