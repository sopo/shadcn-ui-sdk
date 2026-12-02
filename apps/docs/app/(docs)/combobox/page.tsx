import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { ComboboxAutoHighlight } from "@/components/generated/combobox-auto-highlight"
import { ComboboxBasic } from "@/components/generated/combobox-basic"
import { ComboboxWithClear } from "@/components/generated/combobox-clear"
import { ComboboxWithCustomItems } from "@/components/generated/combobox-custom-items"
import { ComboboxDisabled } from "@/components/generated/combobox-disabled"
import { comboboxExampleCode } from "@/components/generated/combobox-example-code"
import { ComboboxWithGroupsAndSeparator } from "@/components/generated/combobox-groups"
import { ComboxboxInputGroup } from "@/components/generated/combobox-input-group"
import { ComboboxInvalid } from "@/components/generated/combobox-invalid"
import { ComboboxMultiple } from "@/components/generated/combobox-multiple"
import { ComboboxPopup } from "@/components/generated/combobox-popup"
import { ComboboxRtlExample } from "@/components/generated/combobox-rtl-example"
import { sharedExampleCode } from "@/components/generated/shared-example-code"

export const metadata: Metadata = { title: "Combobox" }

const examples = [
  { id: "multiple", title: "Multiple", filenames: ["combobox-multiple.tsx"], Component: ComboboxMultiple },
  { id: "clear-button", title: "Clear Button", filenames: ["combobox-clear.tsx"], Component: ComboboxWithClear },
  { id: "groups", title: "Groups", filenames: ["combobox-groups.tsx"], Component: ComboboxWithGroupsAndSeparator },
  {
    id: "custom-items",
    title: "Custom Items",
    filenames: ["combobox-custom-items.tsx"],
    Component: ComboboxWithCustomItems,
    install: "pnpm dlx shadcn@latest add item",
  },
  { id: "invalid", title: "Invalid", filenames: ["combobox-invalid.tsx"], Component: ComboboxInvalid },
  { id: "disabled", title: "Disabled", filenames: ["combobox-disabled.tsx"], Component: ComboboxDisabled },
  { id: "auto-highlight", title: "Auto Highlight", filenames: ["combobox-auto-highlight.tsx"], Component: ComboboxAutoHighlight },
  { id: "popup", title: "Popup", filenames: ["combobox-popup.tsx"], Component: ComboboxPopup },
  { id: "input-group", title: "Input Group", filenames: ["combobox-input-group.tsx"], Component: ComboxboxInputGroup },
  {
    id: "rtl",
    title: "RTL",
    filenames: ["combobox-rtl-example.tsx", "combobox-rtl.tsx", "language-selector.tsx"],
    Component: ComboboxRtlExample,
    install: "pnpm dlx shadcn@latest add field",
  },
] as const

const headings = {
  installation: { id: "install-combobox", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const usageCode = `import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"

<Combobox items={["Next.js", "SvelteKit", "Astro"]}>
  <ComboboxInput aria-label="Framework" placeholder="Select a framework" />
  <ComboboxContent>
    <ComboboxEmpty>No frameworks found.</ComboboxEmpty>
    <ComboboxList>
      {(item) => <ComboboxItem key={item} value={item}>{item}</ComboboxItem>}
    </ComboboxList>
  </ComboboxContent>
</Combobox>`

const comboboxProps = [
  { name: "Combobox · items", type: "readonly (Item | { items: readonly Item[] })[]", defaultValue: "undefined" },
  { name: "Combobox · itemToStringLabel", type: "(item: Item) => string", defaultValue: "undefined" },
  { name: "Combobox · itemToStringValue", type: "(item: Item) => string", defaultValue: "undefined" },
  { name: "ComboboxInput · children", type: "ReactNode", defaultValue: "undefined" },
  { name: "ComboboxInput · showTrigger", type: "boolean", defaultValue: "true" },
  { name: "ComboboxInput · showClear", type: "boolean", defaultValue: "false" },
  { name: "ComboboxContent · anchor", type: "Anchor | string | RefObject<HTMLElement | null>", defaultValue: "undefined" },
  { name: "ComboboxContent · sideOffset", type: "number", defaultValue: "6" },
  { name: "ComboboxList · children", type: "ReactNode | (item: Item, index: number) => ReactNode", defaultValue: "undefined" },
  { name: "ComboboxGroup · items", type: "readonly Item[]", defaultValue: "undefined" },
  { name: "ComboboxCollection · children", type: "(item: Item, index: number) => ReactNode", defaultValue: "Required" },
  { name: "ComboboxValue · children", type: "ReactNode | (value: Value) => ReactNode", defaultValue: "undefined" },
  { name: "ComboboxChip · value", type: "Item", defaultValue: "Selected item at the chip’s position" },
  { name: "ComboboxChip · showRemove", type: "boolean", defaultValue: "true" },
] as const

const exampleCode = { ...comboboxExampleCode, ...sharedExampleCode }
const previewWidth = "w-full max-w-xs"

export default function ComboboxPage() {
  return (
    <DocsArticle title="Combobox" headings={Object.values(headings)}>
      <section aria-label="Combobox preview" className="flex flex-col gap-4">
        <DocsShell contentClassName={previewWidth}>
          <ComboboxBasic />
        </DocsShell>
        <Code code={exampleCode["combobox-basic.tsx"]} filename="combobox-basic.tsx" expandable />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/combobox" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="combobox-usage.tsx" />
      </section>

      <section aria-labelledby={headings.examples.id} className="flex flex-col gap-8">
        <DocsHeading heading={headings.examples} />
        {examples.map((example) => {
          const { id, title, filenames, Component } = example

          return (
            <DocsSection key={id}>
              <DocsHeading as="h3" heading={{ id, title }} />
              <DocsShell label={`${title} preview`} contentClassName={previewWidth}>
                <Component />
              </DocsShell>
              {"install" in example && <Bash code={example.install} />}
              {filenames.map((filename) => (
                <Code key={filename} code={exampleCode[filename]} filename={filename} expandable />
              ))}
            </DocsSection>
          )
        })}
      </section>

      <section aria-labelledby={headings.apiReference.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.apiReference} />
        <div role="region" aria-label="Combobox props table" tabIndex={0} className="overflow-x-auto rounded-xl bg-primary/4">
          <table className="w-full min-w-80 text-left text-sm">
            <caption className="sr-only">Combobox props</caption>
            <thead>
              <tr>
                <th scope="col" className="p-3 font-semibold">Prop</th>
                <th scope="col" className="p-3 font-semibold">Type</th>
                <th scope="col" className="p-3 font-semibold">Default</th>
              </tr>
            </thead>
            <tbody>
              {comboboxProps.map(({ name, type, defaultValue }) => (
                <tr key={name} className="border-t border-border align-top">
                  <th scope="row" className="p-3 font-normal"><code>{name}</code></th>
                  <td className="wrap-anywhere p-3"><code>{type}</code></td>
                  <td className="p-3"><code>{defaultValue}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <a
          href="https://ui-sdk.dev/docs/react/components/combobox#api-reference"
          className="docs-nav-link self-start text-sm"
        >
          UI SDK Combobox API Reference
        </a>
      </section>
    </DocsArticle>
  )
}
