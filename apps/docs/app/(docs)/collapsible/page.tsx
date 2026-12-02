import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { CollapsibleBasic } from "@/components/generated/collapsible-basic"
import { CollapsibleControlled } from "@/components/generated/collapsible-controlled"
import { CollapsibleDemo } from "@/components/generated/collapsible-demo"
import { collapsibleExampleCode } from "@/components/generated/collapsible-example-code"
import { CollapsibleFileTree } from "@/components/generated/collapsible-file-tree"
import { CollapsibleRtlExample } from "@/components/generated/collapsible-rtl-example"
import { CollapsibleSettings } from "@/components/generated/collapsible-settings"
import { sharedExampleCode } from "@/components/generated/shared-example-code"

export const metadata: Metadata = {
  title: "Collapsible",
}

const examples = [
  { id: "basic", title: "Basic", filenames: ["collapsible-basic.tsx"], Component: CollapsibleBasic },
  {
    id: "controlled-state",
    title: "Controlled State",
    filenames: ["collapsible-controlled.tsx"],
    Component: CollapsibleControlled,
  },
  {
    id: "settings-panel",
    title: "Settings Panel",
    filenames: ["collapsible-settings.tsx"],
    Component: CollapsibleSettings,
  },
  {
    id: "file-tree",
    title: "File Tree",
    filenames: ["collapsible-file-tree.tsx"],
    Component: CollapsibleFileTree,
  },
  {
    id: "rtl",
    title: "RTL",
    filenames: ["collapsible-rtl-example.tsx", "collapsible-rtl.tsx", "language-selector.tsx"],
    Component: CollapsibleRtlExample,
  },
] as const

const headings = {
  installation: { id: "install-collapsible", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const usageCode = `import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

<Collapsible>
  <CollapsibleTrigger>Shipping details</CollapsibleTrigger>
  <CollapsibleContent>Standard shipping takes 3–5 business days.</CollapsibleContent>
</Collapsible>`

const exampleCode = { ...collapsibleExampleCode, ...sharedExampleCode }
const previewWidth = "w-full max-w-[350px]"

export default function CollapsiblePage() {
  return (
    <DocsArticle title="Collapsible" headings={Object.values(headings)}>
      <section aria-label="Collapsible preview" className="flex flex-col gap-4">
        <DocsShell label="Order details" contentClassName={previewWidth}>
          <CollapsibleDemo />
        </DocsShell>
        <Code code={exampleCode["collapsible-demo.tsx"]} filename="collapsible-demo.tsx" expandable />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/collapsible" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="collapsible-usage.tsx" />
      </section>

      <section aria-labelledby={headings.examples.id} className="flex flex-col gap-8">
        <DocsHeading heading={headings.examples} />
        {examples.map(({ id, title, filenames, Component }) => (
          <DocsSection key={id}>
            <DocsHeading as="h3" heading={{ id, title }} />
            <DocsShell label={`${title} preview`} contentClassName={previewWidth}>
              <Component />
            </DocsShell>
            {id === "settings-panel" && (
              <p className="text-sm text-muted-foreground">
                This example uses unique input IDs and accessible names for the fields and toggle.
                When copying the shadcn example, match each label’s <code>htmlFor</code> to its
                input’s <code>id</code> and give the icon-only toggle an <code>aria-label</code>.
              </p>
            )}
            {filenames.map((filename) => (
              <Code key={filename} code={exampleCode[filename]} filename={filename} expandable />
            ))}
          </DocsSection>
        ))}
      </section>

      <section aria-labelledby={headings.apiReference.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.apiReference} />
        <a
          href="https://ui-sdk.dev/docs/react/components/collapsible#api-reference"
          className="docs-nav-link self-start text-sm"
        >
          UI SDK Collapsible API Reference
        </a>
      </section>
    </DocsArticle>
  )
}
