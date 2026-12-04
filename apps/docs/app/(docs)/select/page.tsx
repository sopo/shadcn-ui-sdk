import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { SelectAlignItem } from "@/components/generated/select-align-item"
import { SelectDemo } from "@/components/generated/select-demo"
import { SelectDisabled } from "@/components/generated/select-disabled"
import { selectExampleCode } from "@/components/generated/select-example-code"
import { SelectGroups } from "@/components/generated/select-groups"
import { SelectInvalid } from "@/components/generated/select-invalid"
import { SelectRtlExample } from "@/components/generated/select-rtl-example"
import { SelectScrollable } from "@/components/generated/select-scrollable"
import { sharedExampleCode } from "@/components/generated/shared-example-code"

export const metadata: Metadata = { title: "Select" }

const examples = [
  { id: "align-item", title: "Align Item With Trigger", files: ["select-align-item.tsx"], Component: SelectAlignItem },
  { id: "groups", title: "Groups", files: ["select-groups.tsx"], Component: SelectGroups },
  { id: "scrollable", title: "Scrollable", files: ["select-scrollable.tsx"], Component: SelectScrollable },
  { id: "disabled", title: "Disabled", files: ["select-disabled.tsx"], Component: SelectDisabled },
  { id: "invalid", title: "Invalid", files: ["select-invalid.tsx"], Component: SelectInvalid },
  { id: "rtl", title: "RTL", files: ["select-rtl-example.tsx", "select-rtl.tsx", "language-selector.tsx"], Component: SelectRtlExample },
] as const

const headings = {
  installation: { id: "installation", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const usageCode = `import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

<Select>
  <SelectTrigger aria-label="Theme">
    <SelectValue placeholder="Theme" />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectItem value="light">Light</SelectItem>
      <SelectItem value="dark">Dark</SelectItem>
      <SelectItem value="system">System</SelectItem>
    </SelectGroup>
  </SelectContent>
</Select>`

const exampleCode = { ...selectExampleCode, ...sharedExampleCode }

const selectProps = [
  { name: "SelectTrigger · size", type: '"sm" | "default"', defaultValue: '"default"' },
  { name: "SelectContent · alignItemWithTrigger", type: "boolean", defaultValue: "true" },
  { name: "SelectContent · side", type: '"top" | "right" | "bottom" | "left" | "inline-start" | "inline-end"', defaultValue: '"bottom"' },
  { name: "SelectContent · sideOffset", type: "number", defaultValue: "4" },
  { name: "SelectContent · align", type: '"start" | "center" | "end"', defaultValue: '"center"' },
  { name: "SelectContent · alignOffset", type: "number", defaultValue: "0" },
  { name: "SelectScrollUpButton · keepMounted", type: "boolean", defaultValue: "false" },
  { name: "SelectScrollDownButton · keepMounted", type: "boolean", defaultValue: "false" },
]

export default function SelectPage() {
  return (
    <DocsArticle title="Select" headings={Object.values(headings)}>
      <section aria-label="Select preview" className="flex flex-col gap-4">
        <DocsShell contentClassName="w-full max-w-48"><SelectDemo /></DocsShell>
        <Code code={exampleCode["select-demo.tsx"]} filename="select-demo.tsx" expandable />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/select" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="select-usage.tsx" />
      </section>

      <section aria-labelledby={headings.examples.id} className="flex flex-col gap-8">
        <DocsHeading heading={headings.examples} />
        {examples.map(({ id, title, files, Component }) => (
          <DocsSection key={id}>
            <DocsHeading as="h3" heading={{ id, title }} />
            <DocsShell label={`${title} preview`} contentClassName="w-full max-w-xs"><Component /></DocsShell>
            {files.map((filename) => (
              <Code key={filename} code={exampleCode[filename]} filename={filename} expandable />
            ))}
          </DocsSection>
        ))}
      </section>

      <section aria-labelledby={headings.apiReference.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.apiReference} />
        <div role="region" aria-label="Select props table" tabIndex={0} className="overflow-x-auto rounded-xl bg-primary/4">
          <table className="w-full min-w-80 text-left text-sm">
            <caption className="sr-only">Select props</caption>
            <thead>
              <tr>
                <th scope="col" className="p-3 font-semibold">Prop</th>
                <th scope="col" className="p-3 font-semibold">Type</th>
                <th scope="col" className="p-3 font-semibold">Default</th>
              </tr>
            </thead>
            <tbody>
              {selectProps.map(({ name, type, defaultValue }) => (
                <tr key={name} className="border-t border-border align-top">
                  <th scope="row" className="p-3 font-normal"><code>{name}</code></th>
                  <td className="wrap-anywhere p-3"><code>{type}</code></td>
                  <td className="p-3"><code>{defaultValue}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-muted-foreground">
          To migrate a record of string labels, convert its keys and labels into an <code>items</code> array
          of <code>{"{ value, label }"}</code> entries.
        </p>
        <p className="text-sm text-muted-foreground">
          A <code>null</code> value is an empty selection. The popup uses edge placement and leaves every
          option unselected when the value is empty. <code>alignOffset</code> also applies when the popup
          aligns with the selected item.
        </p>
        <a href="https://ui-sdk.dev/docs/react/components/select#api-reference" className="docs-nav-link self-start text-sm">
          UI SDK Select API Reference
        </a>
      </section>
    </DocsArticle>
  )
}
