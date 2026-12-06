import { spawnSync } from "node:child_process"
import { existsSync } from "node:fs"
import { mkdtemp, readFile, rename, rm, writeFile } from "node:fs/promises"
import { join } from "node:path"
import { fileURLToPath } from "node:url"

const repo = fileURLToPath(new URL("../", import.meta.url))
const projectName = "consumer-playground"
const project = join(repo, projectName)

async function configureRegistry(directory) {
  const configPath = join(directory, "components.json")
  const config = JSON.parse(await readFile(configPath, "utf8"))
  if (!config.style?.startsWith("ui-sdk-")) {
    throw new Error("The consumer playground needs the shadcn/ui UI SDK base.")
  }
  config.registries ??= {}
  if (config.registries["@ui-sdk"]) return

  config.registries["@ui-sdk"] = "https://shadcn-ui-sdk.vercel.app/r/{name}.json"
  await writeFile(configPath, JSON.stringify(config, null, 2) + "\n")
}

if (existsSync(project)) {
  await configureRegistry(project)
} else {
  const workspace = await mkdtemp(join(repo, ".consumer-playground-"))
  const generated = join(workspace, projectName)

  try {
    console.log(`Creating a fresh shadcn project at ${project}\n`)
    const result = spawnSync("pnpm", [
      "dlx", "shadcn@latest",
      "init",
      "--template", "vite",
      "--base", "ui-sdk",
      "--preset", "vega",
      "--name", projectName,
      "--no-monorepo",
    ], { cwd: workspace, stdio: "inherit" })

    if (result.error) throw result.error
    if (result.status !== 0) throw new Error(`shadcn init failed (${result.signal ?? result.status}).`)

    await configureRegistry(generated)
    await rename(generated, project)
  } finally {
    await rm(workspace, { recursive: true, force: true })
  }
}

console.log(`\nThe shadcn project is ready at ${project} with the @ui-sdk registry configured.`)
