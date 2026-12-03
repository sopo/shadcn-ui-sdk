import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import LabelDemo from "@/components/generated/label-demo"
import { LabelDisabled } from "@/components/generated/label-disabled"
import { LabelDisabledPeer } from "@/components/generated/label-disabled-peer"
import { labelExampleCode } from "@/components/generated/label-example-code"
import { LabelRtlExample } from "@/components/generated/label-rtl-example"
import { LabelWithCheckbox } from "@/components/generated/label-with-checkbox"
import { LabelWithInput } from "@/components/generated/label-with-input"
import { LabelWithTextarea } from "@/components/generated/label-with-textarea"
import { LabelWrapped } from "@/components/generated/label-wrapped"
import { sharedExampleCode } from "@/components/generated/shared-example-code"

export const metadata: Metadata = {
  title: "Label",
}

const examples = [
  { id: "with-input", title: "With Input", filenames: ["label-with-input.tsx"], Component: LabelWithInput },
  { id: "with-checkbox", title: "With Checkbox", filenames: ["label-with-checkbox.tsx"], Component: LabelWithCheckbox },
  { id: "with-textarea", title: "With Textarea", filenames: ["label-with-textarea.tsx"], Component: LabelWithTextarea },
  { id: "wrapped-checkbox", title: "Wrapped Checkbox", filenames: ["label-wrapped.tsx"], Component: LabelWrapped },
  { id: "disabled", title: "Disabled", filenames: ["label-disabled.tsx"], Component: LabelDisabled },
  { id: "disabled-peer", title: "Disabled Peer", filenames: ["label-disabled-peer.tsx"], Component: LabelDisabledPeer },
  {
    id: "rtl",
    title: "RTL",
    filenames: ["label-rtl-example.tsx", "label-rtl.tsx", "language-selector.tsx"],
    Component: LabelRtlExample,
  },
] as const

const headings = {
  installation: { id: "install-label", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const usageCode = `import { Label } from "@/components/ui/label"

<>
  <Label htmlFor="email">Email</Label>
  <input id="email" type="email" />
</>`

const exampleCode = { ...labelExampleCode, ...sharedExampleCode }

export default function LabelPage() {
  return (
    <DocsArticle title="Label" headings={Object.values(headings)}>
      <section aria-label="Label preview" className="flex flex-col gap-4">
        <DocsShell>
          <LabelDemo />
        </DocsShell>
        <Code code={exampleCode["label-demo.tsx"]} filename="label-demo.tsx" expandable />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/label" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="label-usage.tsx" />
      </section>

      <section aria-labelledby={headings.examples.id} className="flex flex-col gap-8">
        <DocsHeading heading={headings.examples} />
        {examples.map(({ id, title, filenames, Component }) => (
          <DocsSection key={id}>
            <DocsHeading as="h3" heading={{ id, title }} />
            <DocsShell label={`${title} preview`} contentClassName="w-full max-w-sm">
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
        <div
          role="region"
          aria-label="Label props table"
          tabIndex={0}
          className="overflow-x-auto rounded-xl bg-primary/4"
        >
          <table className="w-full min-w-80 text-left text-sm">
            <caption className="sr-only">Label props</caption>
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
                <td className="p-3"><code>"label"</code></td>
              </tr>
            </tbody>
          </table>
        </div>
        <a
          href="https://ui-sdk.dev/docs/react/components/label#api-reference"
          className="docs-nav-link self-start text-sm"
        >
          UI SDK Label API Reference
        </a>
      </section>
    </DocsArticle>
  )
}
