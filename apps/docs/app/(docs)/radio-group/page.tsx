import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { RadioGroupChoiceCard } from "@/components/generated/radio-group-choice-card"
import { RadioGroupDemo } from "@/components/generated/radio-group-demo"
import { RadioGroupDescription } from "@/components/generated/radio-group-description"
import { RadioGroupDisabled } from "@/components/generated/radio-group-disabled"
import { radioGroupExampleCode } from "@/components/generated/radio-group-example-code"
import { RadioGroupFieldset } from "@/components/generated/radio-group-fieldset"
import { RadioGroupForm } from "@/components/generated/radio-group-form"
import { RadioGroupInvalid } from "@/components/generated/radio-group-invalid"
import { RadioGroupRtlExample } from "@/components/generated/radio-group-rtl-example"
import { sharedExampleCode } from "@/components/generated/shared-example-code"

export const metadata: Metadata = {
  title: "Radio Group",
}

const examples = [
  { id: "description", title: "Description", filenames: ["radio-group-description.tsx"], Component: RadioGroupDescription },
  { id: "choice-card", title: "Choice Card", filenames: ["radio-group-choice-card.tsx"], Component: RadioGroupChoiceCard },
  { id: "fieldset", title: "Fieldset", filenames: ["radio-group-fieldset.tsx"], Component: RadioGroupFieldset },
  { id: "disabled", title: "Disabled", filenames: ["radio-group-disabled.tsx"], Component: RadioGroupDisabled },
  { id: "invalid", title: "Invalid", filenames: ["radio-group-invalid.tsx"], Component: RadioGroupInvalid },
  {
    id: "rtl",
    title: "RTL",
    filenames: ["radio-group-rtl-example.tsx", "radio-group-rtl.tsx", "language-selector.tsx"],
    Component: RadioGroupRtlExample,
  },
  { id: "controlled-form", title: "Controlled form", filenames: ["radio-group-form.tsx"], Component: RadioGroupForm },
] as const

const headings = {
  installation: { id: "install-radio-group", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const usageCode = `import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

<RadioGroup defaultValue="option-one">
  <div className="flex items-center gap-3">
    <RadioGroupItem value="option-one" id="option-one" />
    <Label htmlFor="option-one">Option One</Label>
  </div>
  <div className="flex items-center gap-3">
    <RadioGroupItem value="option-two" id="option-two" />
    <Label htmlFor="option-two">Option Two</Label>
  </div>
</RadioGroup>`

const exampleCode = { ...radioGroupExampleCode, ...sharedExampleCode }

export default function RadioGroupPage() {
  return (
    <DocsArticle title="Radio Group" headings={Object.values(headings)}>
      <section aria-label="Radio Group preview" className="flex flex-col gap-4">
        <DocsShell>
          <RadioGroupDemo />
        </DocsShell>
        <Code code={exampleCode["radio-group-demo.tsx"]} filename="radio-group-demo.tsx" expandable />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/radio-group" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="radio-group-usage.tsx" />
      </section>

      <section aria-labelledby={headings.examples.id} className="flex flex-col gap-8">
        <DocsHeading heading={headings.examples} />
        {examples.map(({ id, title, filenames, Component }) => (
          <DocsSection key={id}>
            <DocsHeading as="h3" heading={{ id, title }} />
            {id === "controlled-form" && (
              <p className="text-sm text-muted-foreground">
                Use <code>aria-describedby</code> to associate supporting text with a group or an option.
              </p>
            )}
            <DocsShell
              label={`${title} preview`}
              contentClassName={id === "choice-card" ? "w-full max-w-sm" : undefined}
            >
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
        <a
          href="https://ui-sdk.dev/docs/react/components/radio#api-reference"
          className="docs-nav-link self-start text-sm"
        >
          UI SDK Radio API Reference
        </a>
      </section>
    </DocsArticle>
  )
}
