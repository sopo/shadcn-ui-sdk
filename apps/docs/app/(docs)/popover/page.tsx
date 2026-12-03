import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { PopoverAlignments } from "@/components/generated/popover-alignments"
import { PopoverBasic } from "@/components/generated/popover-basic"
import PopoverDemo from "@/components/generated/popover-demo"
import { popoverExampleCode } from "@/components/generated/popover-example-code"
import { PopoverForm } from "@/components/generated/popover-form"
import { PopoverRtlExample } from "@/components/generated/popover-rtl-example"
import { sharedExampleCode } from "@/components/generated/shared-example-code"

export const metadata: Metadata = {
  title: "Popover",
}

const examples = [
  { id: "basic", title: "Basic", filenames: ["popover-basic.tsx"], Component: PopoverBasic },
  { id: "align", title: "Align", filenames: ["popover-alignments.tsx"], Component: PopoverAlignments },
  { id: "with-form", title: "With Form", filenames: ["popover-form.tsx"], Component: PopoverForm },
  {
    id: "rtl",
    title: "RTL",
    filenames: ["popover-rtl-example.tsx", "popover-rtl.tsx", "language-selector.tsx"],
    Component: PopoverRtlExample,
  },
] as const

const headings = {
  installation: { id: "install-popover", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const usageCode = `import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

<Popover>
  <PopoverTrigger>Open popover</PopoverTrigger>
  <PopoverContent>
    <PopoverHeader>
      <PopoverTitle>Dimensions</PopoverTitle>
      <PopoverDescription>Set the dimensions for the layer.</PopoverDescription>
    </PopoverHeader>
  </PopoverContent>
</Popover>`

const exampleCode = { ...popoverExampleCode, ...sharedExampleCode }

const popoverProps = [
  { name: "PopoverContent.align", type: '"start" | "center" | "end"', defaultValue: '"center"' },
  { name: "PopoverContent.alignOffset", type: "number", defaultValue: "0" },
  { name: "PopoverContent.side", type: '"top" | "right" | "bottom" | "left" | "inline-start" | "inline-end" | "start" | "end"', defaultValue: '"bottom"' },
  { name: "PopoverContent.sideOffset", type: "number", defaultValue: "4" },
]

export default function PopoverPage() {
  return (
    <DocsArticle title="Popover" headings={Object.values(headings)}>
      <section aria-label="Popover preview" className="flex flex-col gap-4">
        <DocsShell>
          <PopoverDemo />
        </DocsShell>
        <Code code={exampleCode["popover-demo.tsx"]} filename="popover-demo.tsx" expandable />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/popover" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="popover-usage.tsx" />
      </section>

      <section aria-labelledby={headings.examples.id} className="flex flex-col gap-8">
        <DocsHeading heading={headings.examples} />
        {examples.map(({ id, title, filenames, Component }) => (
          <DocsSection key={id}>
            <DocsHeading as="h3" heading={{ id, title }} />
            <DocsShell label={`${title} preview`}>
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
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className="py-2 pr-6 font-medium">Prop</th>
                <th scope="col" className="py-2 pr-6 font-medium">Type</th>
                <th scope="col" className="py-2 font-medium">Default</th>
              </tr>
            </thead>
            <tbody>
              {popoverProps.map(({ name, type, defaultValue }) => (
                <tr key={name} className="border-b border-border">
                  <td className="py-2 pr-6"><code>{name}</code></td>
                  <td className="py-2 pr-6"><code>{type}</code></td>
                  <td className="py-2"><code>{defaultValue}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <a
          href="https://ui-sdk.dev/docs/react/components/popover#api-reference"
          className="docs-nav-link self-start text-sm"
        >
          UI SDK Popover API Reference
        </a>
      </section>
    </DocsArticle>
  )
}
