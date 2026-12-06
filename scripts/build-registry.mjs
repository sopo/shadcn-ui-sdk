import { spawnSync } from "node:child_process"
import { mkdir, mkdtemp, readdir, rename, rm, unlink } from "node:fs/promises"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { parseArgs } from "node:util"

const root = fileURLToPath(new URL("../", import.meta.url))
const { values } = parseArgs({
  options: { output: { type: "string", short: "o", default: "public/r" } },
})
const output = resolve(root, values.output)
const destinations = [join(root, "public/r"), join(root, "apps/docs/public/r")]

if (!destinations.includes(output)) {
  throw new Error("Use public/r or apps/docs/public/r as the registry output.")
}

await mkdir(dirname(output), { recursive: true })
const staging = await mkdtemp(join(dirname(output), ".registry-"))

try {
  const build = spawnSync("shadcn", ["build", "--output", staging], {
    cwd: root,
    stdio: "inherit",
  })
  if (build.error) throw build.error
  if (build.status !== 0) throw new Error(`shadcn build failed (${build.signal ?? build.status}).`)

  const generated = new Set(await readdir(staging))
  await mkdir(output, { recursive: true })
  for (const file of generated) {
    await rename(join(staging, file), join(output, file))
  }
  for (const file of await readdir(output, { withFileTypes: true })) {
    if (file.isFile() && file.name.endsWith(".json") && !generated.has(file.name)) {
      await unlink(join(output, file.name))
    }
  }
} finally {
  await rm(staging, { recursive: true, force: true })
}
