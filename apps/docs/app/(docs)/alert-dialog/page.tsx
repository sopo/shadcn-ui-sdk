import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { AlertDialogBasic } from "@/components/generated/alert-dialog-basic"
import { AlertDialogConfirmation } from "@/components/generated/alert-dialog-confirmation"
import { AlertDialogDemo } from "@/components/generated/alert-dialog-demo"
import { AlertDialogDestructive } from "@/components/generated/alert-dialog-destructive"
import { alertDialogExampleCode } from "@/components/generated/alert-dialog-example-code"
import { AlertDialogWithMedia } from "@/components/generated/alert-dialog-media"
import { AlertDialogPortalExample } from "@/components/generated/alert-dialog-portal"
import { AlertDialogRtlExample } from "@/components/generated/alert-dialog-rtl-example"
import { AlertDialogSmall } from "@/components/generated/alert-dialog-small"
import { AlertDialogSmallWithMedia } from "@/components/generated/alert-dialog-small-media"
import { sharedExampleCode } from "@/components/generated/shared-example-code"

export const metadata: Metadata = {
  title: "Alert Dialog",
}

const examples = [
  { id: "basic", title: "Basic", files: ["alert-dialog-basic.tsx"], Component: AlertDialogBasic },
  { id: "small", title: "Small", files: ["alert-dialog-small.tsx"], Component: AlertDialogSmall },
  { id: "media", title: "Media", files: ["alert-dialog-media.tsx"], Component: AlertDialogWithMedia },
  {
    id: "small-with-media",
    title: "Small with Media",
    files: ["alert-dialog-small-media.tsx"],
    Component: AlertDialogSmallWithMedia,
  },
  {
    id: "destructive",
    title: "Destructive",
    files: ["alert-dialog-destructive.tsx"],
    Component: AlertDialogDestructive,
  },
  {
    id: "controlled-confirmation",
    title: "Controlled Confirmation",
    files: ["alert-dialog-confirmation.tsx"],
    Component: AlertDialogConfirmation,
  },
  {
    id: "custom-portal",
    title: "Custom Portal",
    files: ["alert-dialog-portal.tsx"],
    Component: AlertDialogPortalExample,
  },
  {
    id: "rtl",
    title: "RTL",
    files: ["alert-dialog-rtl-example.tsx", "alert-dialog-rtl.tsx", "language-selector.tsx"],
    Component: AlertDialogRtlExample,
  },
] as const

const headings = {
  installation: { id: "install-alert-dialog", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const usageCode = `import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

<AlertDialog>
  <AlertDialogTrigger>Review archive</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogTitle>Archive this chat?</AlertDialogTitle>
    <AlertDialogDescription>You can restore it later.</AlertDialogDescription>
    <AlertDialogCancel>Keep chat</AlertDialogCancel>
  </AlertDialogContent>
</AlertDialog>`

const exampleCode = { ...alertDialogExampleCode, ...sharedExampleCode }

const alertDialogProps = [
  { name: "AlertDialogContent.size", type: '"default" | "sm"', defaultValue: '"default"' },
  { name: "AlertDialogCancel.variant", type: "Button variant", defaultValue: '"outline"' },
  { name: "AlertDialogCancel.size", type: "Button size", defaultValue: '"default"' },
  { name: "AlertDialogPortal.container", type: "HTMLElement | ShadowRoot | RefObject | null", defaultValue: "document.body" },
  { name: "AlertDialogPortal.keepMounted", type: "boolean", defaultValue: "false" },
  { name: "AlertDialogOverlay.forceRender", type: "boolean", defaultValue: "false" },
]

export default function AlertDialogPage() {
  return (
    <DocsArticle title="Alert Dialog" headings={Object.values(headings)}>
      <section aria-label="Alert Dialog preview" className="flex flex-col gap-4">
        <DocsShell>
          <AlertDialogDemo />
        </DocsShell>
        <Code code={exampleCode["alert-dialog-demo.tsx"]} filename="alert-dialog-demo.tsx" expandable />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/alert-dialog" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="alert-dialog-usage.tsx" />
      </section>

      <section aria-labelledby={headings.examples.id} className="flex flex-col gap-8">
        <DocsHeading heading={headings.examples} />
        {examples.map(({ id, title, files, Component }) => (
          <DocsSection key={id}>
            <DocsHeading as="h3" heading={{ id, title }} />
            <DocsShell label={`${title} preview`}>
              <Component />
            </DocsShell>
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
              {alertDialogProps.map(({ name, type, defaultValue }) => (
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
          href="https://ui-sdk.dev/docs/react/components/alert-dialog#api-reference"
          className="docs-nav-link self-start text-sm"
        >
          UI SDK Alert Dialog API Reference
        </a>
      </section>
    </DocsArticle>
  )
}
