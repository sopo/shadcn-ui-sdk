import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { sharedExampleCode } from "@/components/generated/shared-example-code"
import { TextareaButton } from "@/components/generated/textarea-button"
import { TextareaDemo } from "@/components/generated/textarea-demo"
import { TextareaDisabled } from "@/components/generated/textarea-disabled"
import { textareaExampleCode } from "@/components/generated/textarea-example-code"
import { TextareaField } from "@/components/generated/textarea-field"
import { TextareaForm } from "@/components/generated/textarea-form"
import { TextareaInvalid } from "@/components/generated/textarea-invalid"
import { TextareaRtlExample } from "@/components/generated/textarea-rtl-example"

export const metadata: Metadata = {
  title: "Textarea",
}

const examples = [
  { id: "field", title: "Field", filenames: ["textarea-field.tsx"], Component: TextareaField },
  { id: "disabled", title: "Disabled", filenames: ["textarea-disabled.tsx"], Component: TextareaDisabled },
  { id: "invalid", title: "Invalid", filenames: ["textarea-invalid.tsx"], Component: TextareaInvalid },
  { id: "button", title: "Button", filenames: ["textarea-button.tsx"], Component: TextareaButton },
  {
    id: "rtl",
    title: "RTL",
    filenames: ["textarea-rtl-example.tsx", "textarea-rtl.tsx", "language-selector.tsx"],
    Component: TextareaRtlExample,
  },
  { id: "controlled-form", title: "Controlled form", filenames: ["textarea-form.tsx"], Component: TextareaForm },
] as const

const headings = {
  installation: { id: "install-textarea", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const usageCode = `import { Textarea } from "@/components/ui/textarea"

<Textarea aria-label="Message" />`

const exampleCode = { ...textareaExampleCode, ...sharedExampleCode }
const previewWidth = "w-full max-w-sm"

export default function TextareaPage() {
  return (
    <DocsArticle title="Textarea" headings={Object.values(headings)}>
      <section aria-label="Textarea preview" className="flex flex-col gap-4">
        <DocsShell contentClassName={previewWidth}>
          <TextareaDemo />
        </DocsShell>
        <Code code={exampleCode["textarea-demo.tsx"]} filename="textarea-demo.tsx" expandable />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/textarea" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="textarea-usage.tsx" />
      </section>

      <section aria-labelledby={headings.examples.id} className="flex flex-col gap-8">
        <DocsHeading heading={headings.examples} />
        {examples.map(({ id, title, filenames, Component }) => (
          <DocsSection key={id}>
            <DocsHeading as="h3" heading={{ id, title }} />
            <DocsShell label={`${title} preview`} contentClassName={previewWidth}>
              <Component />
            </DocsShell>
            {filenames.map((filename) => (
              <Code key={filename} code={exampleCode[filename]} filename={filename} expandable />
            ))}
          </DocsSection>
        ))}
      </section>

      <section aria-labelledby={headings.apiReference.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.apiReference} />
        <p className="text-sm text-muted-foreground">
          The registry <code>Textarea</code> accepts the props of React’s native <code>{"<textarea>"}</code>.
        </p>
        <p className="text-sm text-muted-foreground">
          Pass <code>rows</code> to use the browser’s native row sizing. Omit it to let the textarea
          grow with its content. For Vega’s content sizing with a <code>rows</code> prop, pass{" "}
          <code>{'className="field-sizing-content"'}</code>.
        </p>
        <p className="text-sm text-muted-foreground">
          To associate stock shadcn <code>FieldDescription</code> text with the textarea, give the description
          an <code>id</code> and set the textarea’s <code>aria-describedby</code> to that ID. See the{" "}
          <a href="#controlled-form" className="docs-nav-link">Controlled form example</a>.
        </p>
        <a
          href="https://react.dev/reference/react-dom/components/textarea#props"
          className="docs-nav-link self-start text-sm"
        >
          React <code>{"<textarea>"}</code> props
        </a>
        <a
          href="https://ui-sdk.dev/docs/react/components/textarea#api-reference"
          className="docs-nav-link self-start text-sm"
        >
          UI SDK Textarea primitive API reference
        </a>
      </section>
    </DocsArticle>
  )
}
