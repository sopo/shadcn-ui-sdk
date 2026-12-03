import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { InputDisabled } from "@/components/generated/input-disabled"
import { inputExampleCode } from "@/components/generated/input-example-code"
import { InputField } from "@/components/generated/input-field"
import { InputFile } from "@/components/generated/input-file"
import { InputForm } from "@/components/generated/input-form"
import { InputInputGroup } from "@/components/generated/input-input-group"
import { InputInvalid } from "@/components/generated/input-invalid"
import { InputRequired } from "@/components/generated/input-required"

export const metadata: Metadata = {
  title: "Input",
}

const examples = [
  { id: "disabled", title: "Disabled", filename: "input-disabled.tsx", Component: InputDisabled },
  { id: "invalid", title: "Invalid", filename: "input-invalid.tsx", Component: InputInvalid },
  { id: "file", title: "File", filename: "input-file.tsx", Component: InputFile },
  { id: "required", title: "Required", filename: "input-required.tsx", Component: InputRequired },
  { id: "input-group", title: "Input Group", filename: "input-input-group.tsx", Component: InputInputGroup },
  { id: "controlled-form", title: "Controlled form", filename: "input-form.tsx", Component: InputForm },
] as const

const headings = {
  installation: { id: "install-input", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const usageCode = `import { Input } from "@/components/ui/input"

<Input type="email" aria-label="Email" />`

const previewWidth = "w-full max-w-sm"

export default function InputPage() {
  return (
    <DocsArticle title="Input" headings={Object.values(headings)}>
      <section aria-label="Input preview" className="flex flex-col gap-4">
        <DocsShell contentClassName={previewWidth}>
          <InputField />
        </DocsShell>
        <Code code={inputExampleCode["input-field.tsx"]} filename="input-field.tsx" expandable />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/input" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="input-usage.tsx" />
      </section>

      <section aria-labelledby={headings.examples.id} className="flex flex-col gap-8">
        <DocsHeading heading={headings.examples} />
        {examples.map(({ id, title, filename, Component }) => (
          <DocsSection key={id}>
            <DocsHeading as="h3" heading={{ id, title }} />
            <DocsShell label={`${title} preview`} contentClassName={previewWidth}>
              <Component />
            </DocsShell>
            <Code code={inputExampleCode[filename]} filename={filename} expandable />
          </DocsSection>
        ))}
      </section>

      <section aria-labelledby={headings.apiReference.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.apiReference} />
        <div
          role="region"
          aria-label="Input props table"
          tabIndex={0}
          className="overflow-x-auto rounded-xl bg-primary/4"
        >
          <table className="w-full min-w-80 text-left text-sm">
            <caption className="sr-only">Input props</caption>
            <thead>
              <tr>
                <th scope="col" className="p-3 font-semibold">Prop</th>
                <th scope="col" className="p-3 font-semibold">Type</th>
                <th scope="col" className="p-3 font-semibold">Default</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-border align-top">
                <th scope="row" className="p-3 font-normal"><code>data-slot</code></th>
                <td className="p-3"><code>string</code></td>
                <td className="p-3"><code>"input"</code></td>
              </tr>
              <tr className="border-t border-border align-top">
                <th scope="row" className="p-3 font-normal"><code>render</code></th>
                <td className="wrap-anywhere p-3">
                  <code>{'ReactElement | ((props, state) => ReactElement)'}</code>
                </td>
                <td className="p-3"><code>undefined</code></td>
              </tr>
            </tbody>
          </table>
        </div>
        <a
          href="https://react.dev/reference/react-dom/components/input#props"
          className="docs-nav-link self-start text-sm"
        >
          React input props
        </a>
        <a
          href="https://ui-sdk.dev/docs/react/components/input#api-reference"
          className="docs-nav-link self-start text-sm"
        >
          UI SDK Input API Reference
        </a>
      </section>
    </DocsArticle>
  )
}
