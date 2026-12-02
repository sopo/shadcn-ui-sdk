import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { sharedExampleCode } from "@/components/generated/shared-example-code"
import { ToggleGroupDemo } from "@/components/generated/toggle-group-demo"
import { ToggleGroupDisabled } from "@/components/generated/toggle-group-disabled"
import { toggleGroupExampleCode } from "@/components/generated/toggle-group-example-code"
import { ToggleGroupFontWeightSelector } from "@/components/generated/toggle-group-font-weight"
import { ToggleGroupOutline } from "@/components/generated/toggle-group-outline"
import { ToggleGroupRtlExample } from "@/components/generated/toggle-group-rtl-example"
import { ToggleGroupSizes } from "@/components/generated/toggle-group-sizes"
import { ToggleGroupSpacing } from "@/components/generated/toggle-group-spacing"
import { ToggleGroupStyles } from "@/components/generated/toggle-group-styles"
import { ToggleGroupVertical } from "@/components/generated/toggle-group-vertical"

export const metadata: Metadata = {
  title: "Toggle Group",
}

const examples = [
  { id: "outline", title: "Outline", filenames: ["toggle-group-outline.tsx"], Component: ToggleGroupOutline },
  { id: "size", title: "Size", filenames: ["toggle-group-sizes.tsx"], Component: ToggleGroupSizes },
  { id: "spacing", title: "Spacing", filenames: ["toggle-group-spacing.tsx"], Component: ToggleGroupSpacing },
  { id: "vertical", title: "Vertical", filenames: ["toggle-group-vertical.tsx"], Component: ToggleGroupVertical },
  { id: "disabled", title: "Disabled", filenames: ["toggle-group-disabled.tsx"], Component: ToggleGroupDisabled },
  { id: "custom", title: "Custom", filenames: ["toggle-group-font-weight.tsx"], Component: ToggleGroupFontWeightSelector },
  { id: "item-overrides", title: "Item Overrides", filenames: ["toggle-group-styles.tsx"], Component: ToggleGroupStyles },
  {
    id: "rtl",
    title: "RTL",
    filenames: ["toggle-group-rtl.tsx", "language-selector.tsx", "toggle-group-rtl-example.tsx"],
    Component: ToggleGroupRtlExample,
  },
] as const

const headings = {
  installation: { id: "install-toggle-group", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const usageCode = `import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

<ToggleGroup type="single">
  <ToggleGroupItem value="a">A</ToggleGroupItem>
  <ToggleGroupItem value="b">B</ToggleGroupItem>
  <ToggleGroupItem value="c">C</ToggleGroupItem>
</ToggleGroup>`

const exampleCode = { ...toggleGroupExampleCode, ...sharedExampleCode }

const groupProps = [
  ["variant", '"default" | "outline"', '"default"'],
  ["size", '"default" | "sm" | "lg"', '"default"'],
  ["spacing", "number", "2"],
  ["type", '"single" | "multiple"', '"single"'],
  ["loopFocus", "boolean", "true"],
  ["value", "readonly string[]", "—"],
  ["defaultValue", "readonly string[]", "[]"],
]

export default function ToggleGroupPage() {
  return (
    <DocsArticle title="Toggle Group" headings={Object.values(headings)}>
      <section aria-label="Toggle Group preview" className="flex flex-col gap-4">
        <DocsShell>
          <ToggleGroupDemo />
        </DocsShell>
        <Code code={exampleCode["toggle-group-demo.tsx"]} filename="toggle-group-demo.tsx" expandable />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/toggle-group" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="toggle-group-usage.tsx" />
      </section>

      <section aria-labelledby={headings.examples.id} className="flex flex-col gap-8">
        <DocsHeading heading={headings.examples} />
        {examples.map(({ id, title, filenames, Component }) => (
          <DocsSection key={id}>
            <DocsHeading as="h3" heading={{ id, title }} />
            <DocsShell label={`${title} preview`} contentClassName="overflow-x-auto">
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
          aria-label="ToggleGroup props table"
          tabIndex={0}
          className="overflow-x-auto rounded-xl bg-primary/4"
        >
          <table className="w-full min-w-80 text-left text-sm">
            <caption className="sr-only">ToggleGroup props</caption>
            <thead>
              <tr>
                <th scope="col" className="p-3 font-semibold">Prop</th>
                <th scope="col" className="p-3 font-semibold">Type</th>
                <th scope="col" className="p-3 font-semibold">Default</th>
              </tr>
            </thead>
            <tbody>
              {groupProps.map(([prop, type, defaultValue]) => (
                <tr key={prop} className="border-t border-border align-top">
                  <th scope="row" className="p-3 font-normal"><code>{prop}</code></th>
                  <td className="p-3"><code>{type}</code></td>
                  <td className="p-3"><code>{defaultValue}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <p>
            <code>ToggleGroupItem</code> inherits <code>variant</code> and <code>size</code>.
            Set either prop on an item to override its group. Use <code>{"spacing={0}"}</code> for connected items.
          </p>
          <p>
            <code>value</code>, <code>defaultValue</code>, and <code>onValueChange</code> use arrays in both
            selection modes. An explicit <code>multiple</code> prop takes precedence over <code>type</code>.
          </p>
          <h3 className="font-semibold">Migrating from Base UI</h3>
          <ul className="flex list-disc flex-col gap-1 ps-5">
            <li>Disabled items remain reachable with arrow keys and report <code>aria-disabled</code>. Activation leaves selection unchanged.</li>
            <li>
              In <code>onValueChange</code>, update checks for Base UI’s <code>{'"none"'}</code> reason to check
              UI SDK’s <code>{'"item-press"'}</code> or <code>{'"imperative"'}</code> reason.
            </li>
            <li>
              Remove <code>nativeButton</code> from an item with a custom <code>render</code> and forward
              its props to a native <code>&lt;button&gt;</code>.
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
