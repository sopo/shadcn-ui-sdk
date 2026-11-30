import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { checkboxExampleCode } from "@/components/generated/checkbox-example-code"
import { CheckboxForm } from "@/components/generated/checkbox-form"
import { CheckboxInvalid } from "@/components/generated/checkbox-invalid"
import { CheckboxTable } from "@/components/generated/checkbox-table"

export const metadata: Metadata = {
  title: "Checkbox",
}

const examples = [
  {
    id: "invalid",
    title: "Invalid",
    filename: "checkbox-invalid.tsx",
    Component: CheckboxInvalid,
  },
  {
    id: "table",
    title: "Table selection",
    filename: "checkbox-table.tsx",
    Component: CheckboxTable,
  },
] as const

const headings = {
  installation: { id: "install-checkbox", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const usageCode = `import { Checkbox } from "@/components/ui/checkbox"

export function TermsCheckbox() {
  return (
    <label>
      <Checkbox name="terms" />
      Accept terms and conditions
    </label>
  )
}`

const checkboxProps = [
  { name: "checked", type: "boolean", defaultValue: "undefined" },
  { name: "defaultChecked", type: "boolean", defaultValue: "false" },
  { name: "indeterminate", type: "boolean", defaultValue: "false" },
  {
    name: "onCheckedChange",
    type: "(checked: boolean, details: ChangeDetails) => void",
    defaultValue: "undefined",
  },
]

export default function CheckboxPage() {
  return (
    <DocsArticle title="Checkbox" headings={Object.values(headings)}>
      <section aria-label="Checkbox preview" className="flex flex-col gap-4">
        <DocsShell>
          <CheckboxForm />
        </DocsShell>
        <Code code={checkboxExampleCode["checkbox-form.tsx"]} filename="checkbox-form.tsx" expandable />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/checkbox" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="checkbox-usage.tsx" />
      </section>

      <section aria-labelledby={headings.examples.id} className="flex flex-col gap-8">
        <DocsHeading heading={headings.examples} />
        {examples.map(({ id, title, filename, Component }) => (
          <DocsSection key={id}>
            <DocsHeading as="h3" heading={{ id, title }} />
            <DocsShell label={`${title} preview`}>
              <Component />
            </DocsShell>
            <Code code={checkboxExampleCode[filename]} filename={filename} expandable />
          </DocsSection>
        ))}
      </section>

      <section aria-labelledby={headings.apiReference.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.apiReference} />
        <div
          role="region"
          aria-label="Checkbox props table"
          tabIndex={0}
          className="overflow-x-auto rounded-xl bg-primary/4"
        >
          <table className="w-full min-w-80 text-left text-sm">
            <caption className="sr-only">Checkbox props</caption>
            <thead>
              <tr>
                <th scope="col" className="p-3 font-semibold">Prop</th>
                <th scope="col" className="p-3 font-semibold">Type</th>
                <th scope="col" className="p-3 font-semibold">Default</th>
              </tr>
            </thead>
            <tbody>
              {checkboxProps.map(({ name, type, defaultValue }) => (
                <tr key={name} className="border-t border-border align-top">
                  <th scope="row" className="p-3 font-normal"><code>{name}</code></th>
                  <td className="wrap-anywhere p-3"><code>{type}</code></td>
                  <td className="p-3"><code>{defaultValue}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <a
          href="https://ui-sdk.dev/docs/react/components/checkbox#api-reference"
          className="docs-nav-link self-start text-sm"
        >
          UI SDK Checkbox API Reference
        </a>
      </section>
    </DocsArticle>
  )
}
