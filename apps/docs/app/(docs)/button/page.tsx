import { ArrowUpIcon } from "lucide-react"
import type { Metadata } from "next"
import type { ReactNode } from "react"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
import DocsArticle from "@/components/docs-article"
import DocsHeading, { type SectionHeading } from "@/components/docs-heading"
import DocsSection from "@/components/docs-section"
import DocsShell from "@/components/docs-shell"
import { Button, buttonVariants } from "@/components/generated/button"
import { LINKS } from "@/lib/links"

import {
  DropdownExample,
  PendingExample,
  UsageExample,
} from "./interactive-examples"

export const metadata: Metadata = {
  title: "Button",
}

const exampleHeadings = {
  variants: { id: "variants", title: "Variants" },
  sizes: { id: "sizes", title: "Sizes" },
  styledLink: { id: "styled-link", title: "Styled link" },
  dropdownTrigger: { id: "dropdown-trigger", title: "Dropdown trigger" },
  disabled: { id: "disabled", title: "Disabled" },
  pending: { id: "pending", title: "Pending" },
}

const headings = {
  installation: { id: "install-button", title: "Installation" },
  usage: { id: "usage", title: "Usage" },
  examples: {
    id: "examples",
    title: "Examples",
    children: Object.values(exampleHeadings),
  },
  apiReference: { id: "api-reference", title: "API Reference" },
}

type ExampleProps = {
  heading: SectionHeading
  code: string
  filename: string
  expandable?: boolean
  children: ReactNode
}

function Example({
  heading,
  code,
  filename,
  expandable,
  children,
}: ExampleProps) {
  return (
    <DocsSection>
      <DocsHeading as="h3" heading={heading} />
      <DocsShell label={`${heading.title} preview`}>{children}</DocsShell>
      <Code code={code} filename={filename} expandable={expandable} />
    </DocsSection>
  )
}

export default function ButtonPage() {
  return (
    <DocsArticle title="Button" headings={Object.values(headings)}>
      <section aria-label="Button preview" className="flex flex-col gap-4">
        <DocsShell className="sm:min-h-100">
          <UsageExample />
        </DocsShell>
        <Code code={previewCode} filename="button-preview.tsx" />
      </section>

      <section aria-labelledby={headings.installation.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.installation} />
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/button" />
      </section>

      <section aria-labelledby={headings.usage.id} className="flex flex-col gap-3">
        <DocsHeading heading={headings.usage} />
        <Code code={usageCode} filename="button-usage.tsx" />
      </section>

      <ButtonExamples />
      <ButtonApiReference />
    </DocsArticle>
  )
}

function ButtonExamples() {
  return (
    <section aria-labelledby={headings.examples.id} className="flex flex-col gap-8">
      <DocsHeading heading={headings.examples} />
      <Example
        heading={exampleHeadings.variants}
        code={variantsCode}
        filename="button-variants.tsx"
      >
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button>Default</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </div>
      </Example>

      <Example
        heading={exampleHeadings.sizes}
        code={sizesCode}
        filename="button-sizes.tsx"
        expandable
      >
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button size="xs">Extra small</Button>
            <Button size="sm">Small</Button>
            <Button>Default size</Button>
            <Button size="lg">Large</Button>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button size="icon-xs" aria-label="Extra small move up">
              <ArrowUpIcon aria-hidden="true" />
            </Button>
            <Button size="icon-sm" aria-label="Small move up">
              <ArrowUpIcon aria-hidden="true" />
            </Button>
            <Button size="icon" aria-label="Move up">
              <ArrowUpIcon aria-hidden="true" />
            </Button>
            <Button size="icon-lg" aria-label="Large move up">
              <ArrowUpIcon aria-hidden="true" />
            </Button>
          </div>
        </div>
      </Example>

      <Example
        heading={exampleHeadings.styledLink}
        code={linkCode}
        filename="button-link.tsx"
      >
        <a
          href={LINKS.INSTALLATION}
          className={buttonVariants({ variant: "outline" })}
        >
          Read the installation guide
        </a>
      </Example>

      <Example
        heading={exampleHeadings.dropdownTrigger}
        code={dropdownCode}
        filename="button-dropdown.tsx"
        expandable
      >
        <DropdownExample />
      </Example>

      <Example
        heading={exampleHeadings.disabled}
        code={disabledCode}
        filename="button-disabled.tsx"
      >
        <Button disabled>Publish</Button>
      </Example>

      <Example
        heading={exampleHeadings.pending}
        code={pendingCode}
        filename="button-pending.tsx"
        expandable
      >
        <PendingExample delay={saveDelay} />
      </Example>
    </section>
  )
}

function ButtonApiReference() {
  return (
    <section aria-labelledby={headings.apiReference.id} className="flex flex-col gap-3">
      <DocsHeading heading={headings.apiReference} />
      <div
        role="region"
        aria-label="Button props table"
        tabIndex={0}
        className="overflow-x-auto rounded-xl bg-primary/4"
      >
        <table className="w-full min-w-80 text-left text-sm">
          <caption className="sr-only">Button props</caption>
          <thead>
            <tr>
              <th scope="col" className="p-3 font-semibold">
                Prop
              </th>
              <th scope="col" className="p-3 font-semibold">
                Type
              </th>
              <th scope="col" className="p-3 font-semibold">
                Default
              </th>
            </tr>
          </thead>
          <tbody>
            {buttonProps.map(({ name, type, defaultValue }) => (
              <tr key={name} className="border-t border-border align-top">
                <th scope="row" className="p-3 font-normal">
                  <code>{name}</code>
                </th>
                <td className="wrap-anywhere p-3">
                  <code>{type}</code>
                </td>
                <td className="p-3">
                  <code>{defaultValue}</code>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <a
        href="https://ui-sdk.dev/docs/react/components/button#api-reference"
        className="docs-nav-link self-start text-sm"
      >
        UI SDK Button API Reference
      </a>
    </section>
  )
}

const buttonProps = [
  {
    name: "variant",
    type: '"default" | "outline" | "secondary" | "ghost" | "destructive" | "link" | null',
    defaultValue: '"default"',
  },
  {
    name: "size",
    type: '"default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg" | null',
    defaultValue: '"default"',
  },
]

const previewCode = `import { PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export function AddItemButton() {
  return (
    <Button>
      <PlusIcon data-icon="inline-start" aria-hidden="true" />
      Add item
    </Button>
  )
}`

const usageCode = `import { Button } from "@/components/ui/button"

export function SaveButton() {
  return <Button>Save</Button>
}`

const variantsCode = `import { Button } from "@/components/ui/button"

export function ButtonVariants() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button>Default</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="link">Link</Button>
    </div>
  )
}`

const sizesCode = `import { ArrowUpIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export function ButtonSizes() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="xs">Extra small</Button>
        <Button size="sm">Small</Button>
        <Button>Default size</Button>
        <Button size="lg">Large</Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="icon-xs" aria-label="Extra small move up">
          <ArrowUpIcon aria-hidden="true" />
        </Button>
        <Button size="icon-sm" aria-label="Small move up">
          <ArrowUpIcon aria-hidden="true" />
        </Button>
        <Button size="icon" aria-label="Move up">
          <ArrowUpIcon aria-hidden="true" />
        </Button>
        <Button size="icon-lg" aria-label="Large move up">
          <ArrowUpIcon aria-hidden="true" />
        </Button>
      </div>
    </div>
  )
}`

const linkCode = `import { buttonVariants } from "@/components/ui/button"

export function InstallationLink() {
  return (
    <a href="/installation" className={buttonVariants({ variant: "outline" })}>
      Read the installation guide
    </a>
  )
}`

const dropdownCode = `"use client"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function ProfileMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Open menu
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuItem>Profile</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}`

const disabledCode = `import { Button } from "@/components/ui/button"

export function PublishButton() {
  return <Button disabled>Publish</Button>
}`

const saveDelay = 1800

const pendingCode = `"use client"

import { Button } from "@/components/ui/button"

export function SaveButton() {
  return (
    <div className="flex flex-col items-center gap-2">
      <Button
        className="peer"
        onClick={() => new Promise<void>((resolve) => setTimeout(resolve, ${saveDelay}))}
        pendingAnnouncement="Saving changes"
      >
        Save changes
      </Button>
      <span aria-hidden="true" className="invisible peer-data-pending:visible">
        Saving…
      </span>
    </div>
  )
}`
