import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { sharedExampleCode } from "@/components/generated/shared-example-code"
import { TabsControlled } from "@/components/generated/tabs-controlled"
import { TabsDemo } from "@/components/generated/tabs-demo"
import { TabsDisabled } from "@/components/generated/tabs-disabled"
import { tabsExampleCode } from "@/components/generated/tabs-example-code"
import { TabsIcons } from "@/components/generated/tabs-icons"
import { TabsLine } from "@/components/generated/tabs-line"
import { TabsRtlExample } from "@/components/generated/tabs-rtl-example"
import { TabsVertical } from "@/components/generated/tabs-vertical"

export const metadata: Metadata = {
  title: "Tabs",
}

const examples = [
  { id: "line", title: "Line", filenames: ["tabs-line.tsx"], Component: TabsLine },
  { id: "vertical", title: "Vertical", filenames: ["tabs-vertical.tsx"], Component: TabsVertical },
  { id: "disabled", title: "Disabled", filenames: ["tabs-disabled.tsx"], Component: TabsDisabled },
  { id: "icons", title: "Icons", filenames: ["tabs-icons.tsx"], Component: TabsIcons },
  { id: "controlled", title: "Controlled", filenames: ["tabs-controlled.tsx"], Component: TabsControlled },
  {
    id: "rtl",
    title: "RTL",
    filenames: ["tabs-rtl-example.tsx", "tabs-rtl.tsx", "language-selector.tsx"],
    Component: TabsRtlExample,
  },
] as const

const headings = {
  installation: { id: "install-tabs", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const usageCode = `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

<Tabs defaultValue="account" className="w-[400px]">
  <TabsList>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
  </TabsList>
  <TabsContent value="account">Make changes to your account here.</TabsContent>
  <TabsContent value="password">Change your password here.</TabsContent>
</Tabs>`

const exampleCode = { ...tabsExampleCode, ...sharedExampleCode }
const previewClassName = "px-3 sm:px-6 max-[360px]:[&_[data-slot=tabs-trigger][data-orientation=horizontal]]:px-0.5"

export default function TabsPage() {
  return (
    <DocsArticle title="Tabs" headings={Object.values(headings)}>
      <section aria-label="Tabs preview" className="flex flex-col gap-4">
        <DocsShell className={previewClassName} contentClassName="w-full max-w-[400px] [&>*]:max-w-full">
          <TabsDemo />
        </DocsShell>
        <Code code={exampleCode["tabs-demo.tsx"]} filename="tabs-demo.tsx" expandable />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/tabs" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="tabs-usage.tsx" />
      </section>

      <section aria-labelledby={headings.examples.id} className="flex flex-col gap-8">
        <DocsHeading heading={headings.examples} />
        {examples.map(({ id, title, filenames, Component }) => (
          <DocsSection key={id}>
            <DocsHeading as="h3" heading={{ id, title }} />
            <DocsShell label={`${title} preview`} className={previewClassName}>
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
        <div className="overflow-x-auto rounded-xl bg-primary/4">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Tabs props</caption>
            <thead>
              <tr>
                <th scope="col" className="p-3 font-semibold">Prop</th>
                <th scope="col" className="p-3 font-semibold">Type</th>
                <th scope="col" className="p-3 font-semibold">Default</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-border">
                <th scope="row" className="p-3 font-normal"><code>Tabs.activation</code></th>
                <td className="p-3"><code>"manual" | "automatic"</code></td>
                <td className="p-3"><code>"manual"</code></td>
              </tr>
              <tr className="border-t border-border">
                <th scope="row" className="p-3 font-normal"><code>TabsList.variant</code></th>
                <td className="p-3"><code>"default" | "line"</code></td>
                <td className="p-3"><code>"default"</code></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-muted-foreground">
          When migrating from Base UI, replace <code>TabsList activateOnFocus</code> with{" "}
          <code>Tabs activation="automatic"</code> and <code>TabsList loopFocus={"{false}"}</code> with{" "}
          <code>Tabs loop={"{false}"}</code>.
        </p>
        <a
          href="https://ui-sdk.dev/docs/react/components/tabs#api-reference"
          className="docs-nav-link self-start text-sm"
        >
          UI SDK Tabs API Reference
        </a>
      </section>
    </DocsArticle>
  )
}
