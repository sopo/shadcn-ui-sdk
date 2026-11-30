import { mkdir, readFile, writeFile } from "node:fs/promises"

const output = new URL("../components/generated/", import.meta.url)
const fixture = new URL("../../../fixtures/consumer/src/", import.meta.url)

async function generateRegistryComponent(name) {
  const item = JSON.parse(
    await readFile(new URL(`../public/r/${name}.json`, import.meta.url), "utf8"),
  )
  const component = item.files.find((file) => file.target === `@ui/${name}.tsx`)
  if (typeof component?.content !== "string") {
    throw new Error(`The ${name} registry item has no component source`)
  }
  await writeFile(new URL(`${name}.tsx`, output), component.content)
}

async function generateCompanion(name) {
  const filename = `${name}.tsx`
  const source = await readFile(new URL(`design/ui/${filename}`, fixture), "utf8")
  await writeFile(new URL(filename, output), source.replaceAll('from "@/design/ui/', 'from "./'))
}

async function generateCheckboxExamples() {
  const filenames = ["checkbox-form.tsx", "checkbox-invalid.tsx", "checkbox-table.tsx"]
  const examples = await Promise.all(
    filenames.map(async (filename) => {
      const source = await readFile(new URL(`checkbox-examples/${filename}`, fixture), "utf8")
      await writeFile(new URL(filename, output), source.replaceAll('from "@/design/ui/', 'from "./'))
      return [filename, source.replaceAll('from "@/design/ui/', 'from "@/components/ui/')]
    }),
  )
  await writeFile(
    new URL("checkbox-example-code.ts", output),
    `export const checkboxExampleCode = ${JSON.stringify(Object.fromEntries(examples), null, 2)}\n`,
  )
}

await mkdir(output, { recursive: true })
await Promise.all([
  ...["button", "checkbox"].map(generateRegistryComponent),
  ...["dropdown-menu", "field", "label", "separator", "table"].map(generateCompanion),
  generateCheckboxExamples(),
])
