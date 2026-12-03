import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { DialogCloseButton } from "@/components/generated/dialog-close-button"
import { DialogDemo } from "@/components/generated/dialog-demo"
import { dialogExampleCode } from "@/components/generated/dialog-example-code"
import { DialogNoCloseButton } from "@/components/generated/dialog-no-close-button"
import { DialogPortalExample } from "@/components/generated/dialog-portal-example"
import { DialogRtlExample } from "@/components/generated/dialog-rtl-example"
import { DialogScrollableContent } from "@/components/generated/dialog-scrollable-content"
import { DialogStickyFooter } from "@/components/generated/dialog-sticky-footer"
import { sharedExampleCode } from "@/components/generated/shared-example-code"

export const metadata: Metadata = { title: "Dialog" }

const examples = [
  { id: "custom-close-button", title: "Custom Close Button", files: ["dialog-close-button.tsx"], Component: DialogCloseButton },
  { id: "no-close-button", title: "No Close Button", files: ["dialog-no-close-button.tsx"], Component: DialogNoCloseButton },
  { id: "sticky-footer", title: "Sticky Footer", files: ["dialog-sticky-footer.tsx"], Component: DialogStickyFooter },
  { id: "scrollable-content", title: "Scrollable Content", files: ["dialog-scrollable-content.tsx"], Component: DialogScrollableContent },
  { id: "custom-portal", title: "Custom Portal", files: ["dialog-portal-example.tsx"], Component: DialogPortalExample },
  { id: "rtl", title: "RTL", files: ["dialog-rtl-example.tsx", "dialog-rtl.tsx", "language-selector.tsx"], Component: DialogRtlExample },
] as const

const headings = {
  installation: { id: "installation", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const usageCode = `import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

<Dialog>
  <DialogTrigger>Open dialog</DialogTrigger>
  <DialogContent>
    <DialogTitle>Project details</DialogTitle>
    <DialogDescription>Review the project details.</DialogDescription>
  </DialogContent>
</Dialog>`

const exampleCode = { ...dialogExampleCode, ...sharedExampleCode }

const dialogProps = [
  { name: "DialogContent.showCloseButton", type: "boolean", defaultValue: "true" },
  { name: "DialogFooter.showCloseButton", type: "boolean", defaultValue: "false" },
  {
    name: "DialogPortal.container",
    type: "Element | DocumentFragment | RefObject<Element | DocumentFragment | null> | null",
    defaultValue: "Dialog.container ?? document.body",
  },
  { name: "DialogPortal.keepMounted", type: "boolean", defaultValue: "false" },
  { name: "DialogOverlay.forceRender", type: "boolean", defaultValue: "false" },
]

export default function DialogPage() {
  return (
    <DocsArticle title="Dialog" headings={Object.values(headings)}>
      <section aria-label="Dialog preview" className="flex flex-col gap-4">
        <DocsShell><DialogDemo /></DocsShell>
        <Code code={exampleCode["dialog-demo.tsx"]} filename="dialog-demo.tsx" expandable />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/dialog" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="dialog-usage.tsx" />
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
              {dialogProps.map(({ name, type, defaultValue }) => (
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
