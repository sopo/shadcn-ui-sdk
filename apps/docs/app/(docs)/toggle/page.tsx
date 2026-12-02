import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { sharedExampleCode } from "@/components/generated/shared-example-code"
import { ToggleControlled } from "@/components/generated/toggle-controlled"
import { ToggleDemo } from "@/components/generated/toggle-demo"
import { ToggleDisabled } from "@/components/generated/toggle-disabled"
import { toggleExampleCode } from "@/components/generated/toggle-example-code"
import { ToggleIcon } from "@/components/generated/toggle-icon"
import { ToggleOutline } from "@/components/generated/toggle-outline"
import { ToggleRtlExample } from "@/components/generated/toggle-rtl-example"
import { ToggleSizes } from "@/components/generated/toggle-sizes"
import { ToggleText } from "@/components/generated/toggle-text"

export const metadata: Metadata = {
  title: "Toggle",
}

const examples = [
  { id: "outline", title: "Outline", filenames: ["toggle-outline.tsx"], Component: ToggleOutline },
  { id: "with-text", title: "With Text", filenames: ["toggle-text.tsx"], Component: ToggleText },
  { id: "size", title: "Size", filenames: ["toggle-sizes.tsx"], Component: ToggleSizes },
  { id: "disabled", title: "Disabled", filenames: ["toggle-disabled.tsx"], Component: ToggleDisabled },
  { id: "icon-only", title: "Icon Only", filenames: ["toggle-icon.tsx"], Component: ToggleIcon },
  { id: "controlled", title: "Controlled", filenames: ["toggle-controlled.tsx"], Component: ToggleControlled },
  {
    id: "rtl",
    title: "RTL",
    filenames: ["toggle-rtl.tsx", "language-selector.tsx", "toggle-rtl-example.tsx"],
    Component: ToggleRtlExample,
  },
] as const

const headings = {
  installation: { id: "install-toggle", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const usageCode = `import { Toggle } from "@/components/ui/toggle"

<Toggle>Toggle</Toggle>`

const exampleCode = { ...toggleExampleCode, ...sharedExampleCode }

export default function TogglePage() {
  return (
    <DocsArticle title="Toggle" headings={Object.values(headings)}>
      <section aria-label="Toggle preview" className="flex flex-col gap-4">
        <DocsShell>
          <ToggleDemo />
        </DocsShell>
        <Code code={toggleExampleCode["toggle-demo.tsx"]} filename="toggle-demo.tsx" expandable />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/toggle" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="toggle-usage.tsx" />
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
        <div
          role="region"
          aria-label="Toggle props table"
          tabIndex={0}
          className="overflow-x-auto rounded-xl bg-primary/4"
        >
          <table className="w-full min-w-80 text-left text-sm">
            <caption className="sr-only">Toggle props</caption>
            <thead>
              <tr>
                <th scope="col" className="p-3 font-semibold">Prop</th>
                <th scope="col" className="p-3 font-semibold">Type</th>
                <th scope="col" className="p-3 font-semibold">Default</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-border align-top">
                <th scope="row" className="p-3 font-normal"><code>variant</code></th>
                <td className="p-3"><code>{'"default" | "outline"'}</code></td>
                <td className="p-3"><code>{'"default"'}</code></td>
              </tr>
              <tr className="border-t border-border align-top">
                <th scope="row" className="p-3 font-normal"><code>size</code></th>
                <td className="p-3"><code>{'"default" | "sm" | "lg"'}</code></td>
                <td className="p-3"><code>{'"default"'}</code></td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <h3 className="font-semibold">Migrating from Base UI</h3>
          <ul className="flex list-disc flex-col gap-1 ps-5">
            <li>
              Remove <code>nativeButton</code>. With a custom <code>render</code>, use a
              native <code>&lt;button&gt;</code> and forward the provided props.
            </li>
            <li>
              <code>onPressedChange</code> receives the next pressed boolean first. Update
              checks for Base UI’s <code>{'"none"'}</code> reason to check <code>details.reason</code>{" "}
              for <code>{'"press"'}</code> on user activation or <code>{'"imperative"'}</code>{" "}
              on controller calls.
            </li>
            <li>
              In the With Icon example from the shadcn CLI, replace{" "}
              <code>group-data-[state=on]/toggle:</code> with <code>group-aria-pressed/toggle:</code>{" "}
              to style the icon when the Toggle is pressed.
            </li>
          </ul>
        </div>
        <a
          href="https://ui-sdk.dev/docs/react/components/toggle#api-reference"
          className="docs-nav-link self-start text-sm"
        >
          UI SDK Toggle API Reference
        </a>
      </section>
    </DocsArticle>
  )
}
