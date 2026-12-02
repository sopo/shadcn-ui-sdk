import type { Metadata } from "next"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { DropdownMenuAvatar } from "@/components/generated/dropdown-menu-avatar"
import { DropdownMenuBasic } from "@/components/generated/dropdown-menu-basic"
import { DropdownMenuCheckboxesIcons } from "@/components/generated/dropdown-menu-checkboxes-icons"
import { DropdownMenuCheckboxes } from "@/components/generated/dropdown-menu-checkboxes"
import { DropdownMenuComplex } from "@/components/generated/dropdown-menu-complex"
import { DropdownMenuDemo } from "@/components/generated/dropdown-menu-demo"
import { DropdownMenuDestructive } from "@/components/generated/dropdown-menu-destructive"
import { dropdownMenuExampleCode } from "@/components/generated/dropdown-menu-example-code"
import { DropdownMenuIcons } from "@/components/generated/dropdown-menu-icons"
import { DropdownMenuInDialog } from "@/components/generated/dropdown-menu-in-dialog"
import { DropdownMenuWithInset } from "@/components/generated/dropdown-menu-inset"
import { DropdownMenuRadioGroupDemo } from "@/components/generated/dropdown-menu-radio-group"
import { DropdownMenuRadioIcons } from "@/components/generated/dropdown-menu-radio-icons"
import { DropdownMenuRtlExample } from "@/components/generated/dropdown-menu-rtl-example"
import { DropdownMenuShortcuts } from "@/components/generated/dropdown-menu-shortcuts"
import { DropdownMenuSides } from "@/components/generated/dropdown-menu-sides"
import { DropdownMenuSubmenu } from "@/components/generated/dropdown-menu-submenu"
import { sharedExampleCode } from "@/components/generated/shared-example-code"

export const metadata: Metadata = {
  title: "Dropdown Menu",
}

const examples = [
  { id: "basic", title: "Basic", filenames: ["dropdown-menu-basic.tsx"], Component: DropdownMenuBasic },
  { id: "submenu", title: "Submenu", filenames: ["dropdown-menu-submenu.tsx"], Component: DropdownMenuSubmenu },
  { id: "sides", title: "Sides", filenames: ["dropdown-menu-sides.tsx"], Component: DropdownMenuSides },
  { id: "shortcuts", title: "Shortcuts", filenames: ["dropdown-menu-shortcuts.tsx"], Component: DropdownMenuShortcuts },
  { id: "icons", title: "Icons", filenames: ["dropdown-menu-icons.tsx"], Component: DropdownMenuIcons },
  { id: "checkboxes", title: "Checkboxes", filenames: ["dropdown-menu-checkboxes.tsx"], Component: DropdownMenuCheckboxes },
  {
    id: "checkboxes-with-icons",
    title: "Checkboxes with Icons",
    filenames: ["dropdown-menu-checkboxes-icons.tsx"],
    Component: DropdownMenuCheckboxesIcons,
  },
  { id: "radio-group", title: "Radio Group", filenames: ["dropdown-menu-radio-group.tsx"], Component: DropdownMenuRadioGroupDemo },
  {
    id: "radio-items-with-icons",
    title: "Radio Items with Icons",
    filenames: ["dropdown-menu-radio-icons.tsx"],
    Component: DropdownMenuRadioIcons,
  },
  { id: "destructive", title: "Destructive", filenames: ["dropdown-menu-destructive.tsx"], Component: DropdownMenuDestructive },
  { id: "avatar", title: "Avatar", filenames: ["dropdown-menu-avatar.tsx"], Component: DropdownMenuAvatar },
  { id: "in-dialog", title: "In Dialog", filenames: ["dropdown-menu-in-dialog.tsx"], Component: DropdownMenuInDialog },
  { id: "inset", title: "Inset", filenames: ["dropdown-menu-inset.tsx"], Component: DropdownMenuWithInset },
  { id: "complex", title: "Complex", filenames: ["dropdown-menu-complex.tsx"], Component: DropdownMenuComplex },
  {
    id: "rtl",
    title: "RTL",
    filenames: ["dropdown-menu-rtl.tsx", "language-selector.tsx", "dropdown-menu-rtl-example.tsx"],
    Component: DropdownMenuRtlExample,
  },
] as const

const headings = {
  installation: { id: "install-dropdown-menu", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: { id: "examples", title: "Examples", children: examples.map(({ id, title }) => ({ id, title })) },
  apiReference: { id: "api-reference", title: "API Reference" },
}

const usageCode = `import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

<DropdownMenu>
  <DropdownMenuTrigger>Actions</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuGroup>
      <DropdownMenuItem>Rename</DropdownMenuItem>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>`

const exampleCode = { ...dropdownMenuExampleCode, ...sharedExampleCode }

const props = [
  ["Root and Sub", "loopFocus", "boolean", "true"],
  ["Root", "modal", 'boolean | "pointer"', "true"],
  ["Content and SubContent", "side", '"top" | "right" | "bottom" | "left" | "inline-start" | "inline-end" | "start" | "end"', '"bottom" / "inline-end"'],
  ["Content and SubContent", "align", '"start" | "center" | "end"', '"start"'],
  ["Content and SubContent", "alignOffset", "number", "0 / -3"],
  ["Content and SubContent", "sideOffset", "number", "4 / 0"],
  ["Portal", "container", "HTMLElement | ShadowRoot | RefObject | null", "—"],
  ["Portal", "keepMounted", "boolean", "false (see dialog exception)"],
  ["Label, Item, CheckboxItem, RadioItem and SubTrigger", "inset", "boolean", "false"],
  ["Item", "variant", '"default" | "destructive"', '"default"'],
  ["Item, CheckboxItem and RadioItem", "closeOnClick", "boolean", "true / false / false"],
  ["CheckboxItem", "value", "string", "Generated"],
] as const

export default function DropdownMenuPage() {
  return (
    <DocsArticle title="Dropdown Menu" headings={Object.values(headings)}>
      <section aria-label="Dropdown Menu preview" className="flex flex-col gap-4">
        <DocsShell>
          <DropdownMenuDemo />
        </DocsShell>
        <Code
          code={dropdownMenuExampleCode["dropdown-menu-demo.tsx"]}
          filename="dropdown-menu-demo.tsx"
          expandable
        />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/dropdown-menu" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="dropdown-menu-usage.tsx" />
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
          aria-label="Dropdown Menu props table"
          tabIndex={0}
          className="overflow-x-auto rounded-xl bg-primary/4"
        >
          <table className="w-full min-w-80 text-left text-sm">
            <caption className="sr-only">Dropdown Menu props</caption>
            <thead>
              <tr>
                <th scope="col" className="p-3 font-semibold">Prop</th>
                <th scope="col" className="p-3 font-semibold">Type</th>
                <th scope="col" className="p-3 font-semibold">Default</th>
              </tr>
            </thead>
            <tbody>
              {props.map(([part, prop, type, defaultValue]) => (
                <tr key={prop} className="border-t border-border align-top">
                  <th scope="row" className="p-3 font-normal">
                    <code>{prop}</code>
                    <span className="mt-1 block text-xs text-muted-foreground">{part}</span>
                  </th>
                  <td className="p-3"><code>{type}</code></td>
                  <td className="p-3"><code>{defaultValue}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-muted-foreground">
          A custom portal container places root content or a popover submenu in the supplied element.
          Pass <code>null</code> or an unresolved ref to defer rendering. Sheet submenus stay inside
          their parent menu. Inside a dialog, choose a container within the dialog’s focus scope.
        </p>
        <p className="text-sm text-muted-foreground">
          Root content rendered inside a dialog stays mounted after its first open so focus can
          return to the menu trigger. Set <code>{"keepMounted={false}"}</code> on the portal or
          content to override this default.
        </p>
        <p className="text-sm text-muted-foreground">
          When migrating a Base UI <code>alignOffset</code> or <code>sideOffset</code> callback,
          calculate the offset in your component and pass the resulting number.
        </p>
        <a href="https://ui-sdk.dev/docs/react/components/menu#api-reference" className="docs-nav-link self-start text-sm">
          UI SDK Menu API Reference
        </a>
      </section>
    </DocsArticle>
  )
}
