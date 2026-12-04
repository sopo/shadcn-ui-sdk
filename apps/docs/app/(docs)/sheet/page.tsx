import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { SheetDemo } from "@/components/generated/sheet-demo"
import { sheetExampleCode } from "@/components/generated/sheet-example-code"
import { SheetNoCloseButton } from "@/components/generated/sheet-no-close-button"
import { SheetRtlExample } from "@/components/generated/sheet-rtl-example"
import { SheetSide } from "@/components/generated/sheet-side"
import { sharedExampleCode } from "@/components/generated/shared-example-code"

export const metadata: Metadata = { title: "Sheet" }

const examples = [
  { id: "side", title: "Side", files: ["sheet-side.tsx"], Component: SheetSide },
  { id: "no-close-button", title: "No Close Button", files: ["sheet-no-close-button.tsx"], Component: SheetNoCloseButton },
  { id: "rtl", title: "RTL", files: ["sheet-rtl-example.tsx", "sheet-rtl.tsx", "language-selector.tsx"], Component: SheetRtlExample },
] as const

const headings = {
  installation: { id: "installation", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const usageCode = `import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

<Sheet>
  <SheetTrigger>Open</SheetTrigger>
  <SheetContent>
    <SheetHeader>
      <SheetTitle>Project details</SheetTitle>
      <SheetDescription>Review your project settings.</SheetDescription>
    </SheetHeader>
  </SheetContent>
</Sheet>`

const exampleCode = { ...sheetExampleCode, ...sharedExampleCode }

const sheetProps = [
  { name: "SheetContent.side", type: '"top" | "right" | "bottom" | "left"', defaultValue: '"right"' },
  { name: "SheetContent.showCloseButton", type: "boolean", defaultValue: "true" },
]

export default function SheetPage() {
  return (
    <DocsArticle title="Sheet" headings={Object.values(headings)}>
      <section aria-label="Sheet preview" className="flex flex-col gap-4">
        <DocsShell><SheetDemo /></DocsShell>
        <Code code={exampleCode["sheet-demo.tsx"]} filename="sheet-demo.tsx" expandable />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/sheet" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="sheet-usage.tsx" />
      </section>

      <section aria-labelledby={headings.examples.id} className="flex flex-col gap-8">
        <DocsHeading heading={headings.examples} />
        {examples.map(({ id, title, files, Component }) => (
          <DocsSection key={id}>
            <DocsHeading as="h3" heading={{ id, title }} />
            <DocsShell label={`${title} preview`}><Component /></DocsShell>
            {files.map((filename) => (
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
              {sheetProps.map(({ name, type, defaultValue }) => (
                <tr key={name} className="border-b border-border">
                  <td className="py-2 pr-6"><code>{name}</code></td>
                  <td className="py-2 pr-6"><code>{type}</code></td>
                  <td className="py-2"><code>{defaultValue}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <a href="https://ui-sdk.dev/docs/react/components/dialog#api-reference" className="docs-nav-link self-start text-sm">
          UI SDK Dialog API Reference
        </a>
      </section>
    </DocsArticle>
  )
}
