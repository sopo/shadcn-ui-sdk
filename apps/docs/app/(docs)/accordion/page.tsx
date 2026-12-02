import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { AccordionBasic } from "@/components/generated/accordion-basic"
import { AccordionBorders } from "@/components/generated/accordion-borders"
import { AccordionCard } from "@/components/generated/accordion-card"
import { AccordionControlled } from "@/components/generated/accordion-controlled"
import { AccordionDemo } from "@/components/generated/accordion-demo"
import { AccordionDisabled } from "@/components/generated/accordion-disabled"
import { accordionExampleCode } from "@/components/generated/accordion-example-code"
import { AccordionMultiple } from "@/components/generated/accordion-multiple"
import { AccordionRtlExample } from "@/components/generated/accordion-rtl-example"
import { sharedExampleCode } from "@/components/generated/shared-example-code"

export const metadata: Metadata = {
  title: "Accordion",
}

const examples = [
  { id: "basic", title: "Basic", filenames: ["accordion-basic.tsx"], Component: AccordionBasic },
  { id: "multiple", title: "Multiple", filenames: ["accordion-multiple.tsx"], Component: AccordionMultiple },
  {
    id: "controlled-state",
    title: "Controlled State",
    filenames: ["accordion-controlled.tsx"],
    Component: AccordionControlled,
  },
  { id: "disabled", title: "Disabled", filenames: ["accordion-disabled.tsx"], Component: AccordionDisabled },
  { id: "borders", title: "Borders", filenames: ["accordion-borders.tsx"], Component: AccordionBorders },
  { id: "card", title: "Card", filenames: ["accordion-card.tsx"], Component: AccordionCard },
  {
    id: "rtl",
    title: "RTL",
    filenames: ["accordion-rtl-example.tsx", "accordion-rtl.tsx", "language-selector.tsx"],
    Component: AccordionRtlExample,
  },
] as const

const headings = {
  installation: { id: "install-accordion", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const usageCode = `import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

<Accordion defaultValue={["item-1"]}>
  <AccordionItem value="item-1">
    <AccordionTrigger>Is it accessible?</AccordionTrigger>
    <AccordionContent>
      Yes. It adheres to the WAI-ARIA design pattern.
    </AccordionContent>
  </AccordionItem>
</Accordion>`

const exampleCode = { ...accordionExampleCode, ...sharedExampleCode }
const previewWidth = "w-full max-w-lg"

export default function AccordionPage() {
  return (
    <DocsArticle title="Accordion" headings={Object.values(headings)}>
      <section aria-label="Accordion preview" className="flex flex-col gap-4">
        <DocsShell contentClassName={previewWidth}>
          <AccordionDemo />
        </DocsShell>
        <Code code={exampleCode["accordion-demo.tsx"]} filename="accordion-demo.tsx" expandable />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/accordion" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="accordion-usage.tsx" />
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
        <a
          href="https://ui-sdk.dev/docs/react/components/accordion#api-reference"
          className="docs-nav-link self-start text-sm"
        >
          UI SDK Accordion API Reference
        </a>
      </section>
    </DocsArticle>
  )
}
