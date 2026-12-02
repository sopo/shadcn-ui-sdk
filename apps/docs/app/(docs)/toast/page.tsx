import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { Toaster } from "@/components/generated/toast"
import { ToastDemo } from "@/components/generated/toast-demo"
import { toastExampleCode } from "@/components/generated/toast-example-code"
import { ToastPromise } from "@/components/generated/toast-promise"
import { ToastTypes } from "@/components/generated/toast-types"

export const metadata: Metadata = {
  title: "Toast",
}

const examples = [
  { id: "types", title: "Types", filename: "toast-types.tsx", Component: ToastTypes },
  { id: "promise", title: "Promise", filename: "toast-promise.tsx", Component: ToastPromise },
] as const

const headings = {
  installation: { id: "install-toast", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const layoutCode = `import type { ReactNode } from "react"

import { Toaster } from "@/components/ui/toast"

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  )
}`

const usageCode = `"use client"

import { toast } from "@/components/ui/toast"

export function Notifications() {
  return (
    <button type="button" onClick={() => toast.add({ title: "Event created" })}>
      Show Toast
    </button>
  )
}`

const toastProps = [
  { name: "Toaster.toastManager", type: "ReturnType<typeof createToastManager>", defaultValue: "toast" },
  { name: "ToastProvider.toastManager", type: "ReturnType<typeof createToastManager>", defaultValue: "Local manager" },
  { name: "Toaster / ToastProvider.timeout", type: "number", defaultValue: "5000" },
  { name: "Toaster / ToastProvider.limit", type: "number", defaultValue: "3" },
  { name: "ToastPortal.container", type: "HTMLElement | ShadowRoot | RefObject", defaultValue: "document.body" },
  { name: "Toast.toast", type: "ToastObject", defaultValue: "Required" },
]

export default function ToastPage() {
  return (
    <DocsArticle title="Toast" headings={Object.values(headings)}>
      <Toaster />
      <section aria-label="Toast preview" className="flex flex-col gap-4">
        <DocsShell>
          <ToastDemo />
        </DocsShell>
        <Code code={toastExampleCode["toast-demo.tsx"]} filename="toast-demo.tsx" expandable />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/toast" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={layoutCode} filename="app/layout.tsx" />
        <Code code={usageCode} filename="toast-usage.tsx" />
      </section>

      <section aria-labelledby={headings.examples.id} className="flex flex-col gap-8">
        <DocsHeading heading={headings.examples} />
        {examples.map(({ id, title, filename, Component }) => (
          <DocsSection key={id}>
            <DocsHeading as="h3" heading={{ id, title }} />
            <DocsShell label={`${title} preview`}>
              <Component />
            </DocsShell>
            <Code code={toastExampleCode[filename]} filename={filename} expandable />
          </DocsSection>
        ))}
      </section>

      <section aria-labelledby={headings.apiReference.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.apiReference} />
        <div role="region" aria-label="Toast props table" tabIndex={0} className="overflow-x-auto rounded-xl bg-primary/4">
          <table className="w-full min-w-80 text-left text-sm">
            <caption className="sr-only">Toast props</caption>
            <thead>
              <tr>
                <th scope="col" className="p-3 font-semibold">Prop</th>
                <th scope="col" className="p-3 font-semibold">Type</th>
                <th scope="col" className="p-3 font-semibold">Default</th>
              </tr>
            </thead>
            <tbody>
              {toastProps.map(({ name, type, defaultValue }) => (
                <tr key={name} className="border-t border-border align-top">
                  <th scope="row" className="p-3 font-normal"><code>{name}</code></th>
                  <td className="wrap-anywhere p-3"><code>{type}</code></td>
                  <td className="p-3"><code>{defaultValue}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-muted-foreground">
          UI SDK queues toasts beyond <code>limit</code> and starts their timers when they become visible.
          It derives swipe directions from the viewport’s <code>side</code> and <code>align</code>.
        </p>
        <a href="https://ui-sdk.dev/docs/react/components/toast#api-reference" className="docs-nav-link self-start text-sm">
          UI SDK Toast API Reference
        </a>
        <a href="https://ui-sdk.dev/docs/react/components/toast#overlay-host-and-confirm" className="docs-nav-link self-start text-sm">
          UI SDK Overlay Host
        </a>
      </section>
    </DocsArticle>
  )
}
