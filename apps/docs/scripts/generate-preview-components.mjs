import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises"

const item = JSON.parse(
  await readFile(new URL("../public/r/button.json", import.meta.url), "utf8"),
)
const button = item.files.find((file) => file.target === "@ui/button.tsx")
if (typeof button?.content !== "string") {
  throw new Error("The Button registry item has no Button source")
}

const output = new URL("../components/generated/", import.meta.url)
await mkdir(output, { recursive: true })
await Promise.all([
  writeFile(new URL("button.tsx", output), button.content),
  copyFile(
    new URL("../../../fixtures/consumer/src/design/ui/dropdown-menu.tsx", import.meta.url),
    new URL("dropdown-menu.tsx", output),
  ),
])
