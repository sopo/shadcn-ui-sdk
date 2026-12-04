import { execFile, spawn } from "node:child_process"
import { once } from "node:events"
import { readFileSync } from "node:fs"
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises"
import { createServer } from "node:http"
import { createRequire } from "node:module"
import { tmpdir } from "node:os"
import { basename, join } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"
import { promisify } from "node:util"
import { test as base } from "@playwright/test"

const run = promisify(execFile)
const repo = fileURLToPath(new URL("../", import.meta.url))
const fixture = join(repo, "fixtures/consumer")
const registry: { items: { name: string; type: string }[] } = JSON.parse(
  readFileSync(join(repo, "registry.json"), "utf8"),
)
const registryItems = registry.items
  .filter((item) => item.type === "registry:ui")
  .map((item) => item.name)
const itemsWithStockDependencies = ["alert-dialog", "combobox", "command", "field", "sheet", "toast"]
const itemsUsingStockButton = ["alert-dialog", "sheet", "toast"]
const fixtureExclusions = new Set(["node_modules", "dist", "input-group.tsx", ...registryItems.map((item) => item + ".tsx")])

type Consumer = {
  directory: string
  url: string
}

async function serveRegistry(directory: string) {
  const filenames = ["registry.json", ...registryItems.map((item) => item + ".json")]
  const files = new Map(
    await Promise.all(
      filenames.map(async (name) => [
        "/r/" + name,
        await readFile(join(directory, name)),
      ] as const),
    ),
  )
  const server = createServer((request, response) => {
    const file = files.get(request.url ?? "")
    if (!file) {
      response.writeHead(404).end()
      return
    }
    response.writeHead(200, { "Content-Type": "application/json" }).end(file)
  })
  server.listen(0, "127.0.0.1")
  await once(server, "listening")
  const address = server.address()
  if (!address || typeof address === "string") {
    server.close()
    throw new Error("Expected the registry to be served over TCP")
  }
  return { server, url: "http://127.0.0.1:" + address.port + "/r/" }
}

export function answerOverwritePrompt(directory: string, answer: "y" | "n") {
  return new Promise<void>((resolve, reject) => {
    const child = spawn(
      "pnpm",
      ["exec", "shadcn", "add", "@ui-sdk/button", "--yes", "--cwd", directory],
      { cwd: repo, stdio: ["pipe", "pipe", "pipe"], timeout: 30_000 },
    )
    let output = ""
    let answered = false
    const collect = (chunk: Buffer) => {
      output += chunk.toString()
      if (!answered && /button\.tsx already exists\. Would you like to overwrite\?/i.test(output)) {
        answered = true
        child.stdin.end(answer + "\n")
      }
    }
    child.stdout.on("data", collect)
    child.stderr.on("data", collect)
    child.on("error", reject)
    child.on("close", (code) => {
      if (code === 0 && answered) {
        resolve()
      } else {
        reject(new Error("Expected the shadcn overwrite prompt (exit " + code + ")\n" + output))
      }
    })
  })
}

export async function withInstalledComponents(
  registryTemplate: string,
  use: (consumer: Consumer) => Promise<void>,
) {
  const directory = await mkdtemp(join(tmpdir(), "ui-sdk-consumer-"))
  try {
    await cp(fixture, directory, {
      recursive: true,
      filter: (path) => !fixtureExclusions.has(basename(path)),
    })
    const configPath = join(directory, "components.json")
    const config = JSON.parse(await readFile(configPath, "utf8"))
    config.registries["@ui-sdk"] = registryTemplate
    await writeFile(configPath, JSON.stringify(config, null, 2) + "\n")

    await run("pnpm", ["install", "--frozen-lockfile"], { cwd: directory })
    const withStock = itemsWithStockDependencies.map((item) => "@ui-sdk/" + item)
    await run("pnpm", ["exec", "shadcn", "add", ...withStock, "--yes", "--cwd", directory], { cwd: repo })
    // Preserve the stock Button for the installed components that compose it.
    const stockAliases = await Promise.all(itemsUsingStockButton.map(async (item) => {
      const stock = join(directory, "src/design/stock-" + item)
      const filename = item + ".tsx"
      await mkdir(stock)
      await Promise.all([filename, "button.tsx"].map((file) =>
        cp(join(directory, "src/design/ui", file), join(stock, file)),
      ))
      return { find: "@/design/ui/" + item, replacement: join(stock, filename) }
    }))
    // Command installs the stock Dialog. Replace it before installing the other Registry Components.
    await run("pnpm", ["exec", "shadcn", "add", "@ui-sdk/dialog", "--yes", "--overwrite", "--cwd", directory], { cwd: repo })
    // Toggle Group installs Toggle through its registry dependency.
    const items = registryItems
      .filter((item) => item !== "toggle" && item !== "dialog" && !itemsWithStockDependencies.includes(item))
      .map((item) => "@ui-sdk/" + item)
    await run("pnpm", ["exec", "shadcn", "add", ...items, "--yes", "--overwrite", "--cwd", directory], { cwd: repo })
    await run("pnpm", ["run", "build"], { cwd: directory })
    const resolve = createRequire(join(directory, "package.json")).resolve
    const { createServer: createViteServer } = await import(pathToFileURL(resolve("vite")).href)
    const vite = await createViteServer({
      root: directory,
      resolve: { alias: stockAliases },
      server: { host: "127.0.0.1", port: 0 },
    })
    try {
      await vite.listen()
      await use({ directory, url: vite.resolvedUrls.local[0] })
    } finally {
      await vite.close()
    }
  } finally {
    await rm(directory, { recursive: true, force: true })
  }
}

export const test = base.extend<{}, { consumer: Consumer & { registryUrl: string } }>({
  consumer: [
    async ({}, use) => {
      const registryDirectory = await mkdtemp(join(tmpdir(), "ui-sdk-registry-"))
      try {
        await run("pnpm", ["exec", "shadcn", "build", "--output", registryDirectory], { cwd: repo })
        const { server: registry, url: registryUrl } = await serveRegistry(registryDirectory)
        try {
          await withInstalledComponents(registryUrl + "{name}.json", (consumer) =>
            use({ ...consumer, registryUrl }),
          )
        } finally {
          await new Promise<void>((resolve, reject) =>
            registry.close((error) => error ? reject(error) : resolve()),
          )
        }
      } finally {
        await rm(registryDirectory, { recursive: true, force: true })
      }
    },
    { scope: "worker", timeout: 120_000 },
  ],
})
