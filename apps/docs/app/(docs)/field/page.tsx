import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { FieldCheckbox } from "@/components/generated/field-checkbox"
import { FieldChoiceCard } from "@/components/generated/field-choice-card"
import { FieldDemo } from "@/components/generated/field-demo"
import { fieldExampleCode } from "@/components/generated/field-example-code"
import { FieldGroupExample } from "@/components/generated/field-group"
import { FieldInput } from "@/components/generated/field-input"
import { FieldResponsive } from "@/components/generated/field-responsive"
import { FieldSelect } from "@/components/generated/field-select"
import { FieldValidation } from "@/components/generated/field-validation"

export const metadata: Metadata = {
  title: "Field",
}

const examples = [
  { id: "input", title: "Input", filename: "field-input.tsx", Component: FieldInput },
  { id: "select", title: "Select", filename: "field-select.tsx", Component: FieldSelect },
  { id: "checkbox", title: "Checkbox", filename: "field-checkbox.tsx", Component: FieldCheckbox },
  { id: "choice-card", title: "Choice Card", filename: "field-choice-card.tsx", Component: FieldChoiceCard },
  { id: "field-group", title: "Field Group", filename: "field-group.tsx", Component: FieldGroupExample },
  { id: "responsive-layout", title: "Responsive Layout", filename: "field-responsive.tsx", Component: FieldResponsive },
  { id: "validation", title: "Validation", filename: "field-validation.tsx", Component: FieldValidation },
] as const

const headings = {
  installation: { id: "install-field", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const usageCode = `import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"

<Field>
  <FieldLabel htmlFor="email">Email</FieldLabel>
  <input id="email" name="email" type="email" />
  <FieldDescription>Use your work email address.</FieldDescription>
</Field>`

const props = [
  { name: "Field orientation", type: '"vertical" | "horizontal" | "responsive"', defaultValue: '"vertical"' },
  { name: "Field data-disabled", type: 'boolean | "" | "true" | "false"', defaultValue: "undefined" },
  { name: "Field data-invalid", type: 'boolean | "" | "true" | "false"', defaultValue: "undefined" },
  { name: "Field invalid", type: "boolean", defaultValue: "Derived from data-invalid" },
  { name: "FieldLegend variant", type: '"legend" | "label"', defaultValue: '"legend"' },
  { name: "FieldError errors", type: "Array<{ message?: string } | undefined>", defaultValue: "undefined" },
]

export default function FieldPage() {
  return (
    <DocsArticle title="Field" headings={Object.values(headings)}>
      <section aria-label="Field preview" className="flex flex-col gap-4">
        <DocsShell contentClassName="flex w-full justify-center">
          <FieldDemo />
        </DocsShell>
        <Code code={fieldExampleCode["field-demo.tsx"]} filename="field-demo.tsx" expandable />
      </section>
      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/field" />
      </section>
      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="field-usage.tsx" />
      </section>
      <section aria-labelledby={headings.examples.id} className="flex flex-col gap-8">
        <DocsHeading heading={headings.examples} />
        {examples.map(({ id, title, filename, Component }) => (
          <DocsSection key={id}>
            <DocsHeading as="h3" heading={{ id, title }} />
            <DocsShell
              label={`${title} preview`}
              contentClassName="flex w-full justify-center"
            >
              <Component />
            </DocsShell>
            <Code code={fieldExampleCode[filename]} filename={filename} expandable />
          </DocsSection>
        ))}
      </section>
      <section aria-labelledby={headings.apiReference.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.apiReference} />
        <div
          role="region"
          aria-label="Field props table"
          tabIndex={0}
          className="overflow-x-auto rounded-xl bg-primary/4"
        >
          <table className="w-full min-w-80 text-left text-sm">
            <caption className="sr-only">Field props</caption>
            <thead>
              <tr>
                <th scope="col" className="p-3 font-semibold">Prop</th>
                <th scope="col" className="p-3 font-semibold">Type</th>
                <th scope="col" className="p-3 font-semibold">Default</th>
              </tr>
            </thead>
            <tbody>
              {props.map(({ name, type, defaultValue }) => (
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
          href="https://ui-sdk.dev/docs/react/components/field#api-reference"
          className="docs-nav-link self-start text-sm"
        >
          UI SDK Field API Reference
        </a>
      </section>
    </DocsArticle>
  )
}
