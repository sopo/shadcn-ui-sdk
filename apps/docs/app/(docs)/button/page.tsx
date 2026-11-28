import { ArrowUpIcon } from "lucide-react"
import type { Metadata } from "next"
import type { ReactNode } from "react"

import Bash from "@/components/bash"
import Code from "@/components/code-block"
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

type ExampleProps = {
  title: string
  code: string
  filename: string
  expandable?: boolean
  children: ReactNode
}

function Example({
  title,
  code,
  filename,
  expandable,
  children,
}: ExampleProps) {
  return (
    <DocsSection>
      <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
      <DocsShell label={`${title} preview`}>{children}</DocsShell>
      <Code code={code} filename={filename} expandable={expandable} />
    </DocsSection>
  )
}

export default function ButtonPage() {
  return (
    <article className="flex flex-col gap-12">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Button
      </h1>

      <section aria-label="Button preview" className="flex flex-col gap-4">
        <DocsShell>
          <UsageExample />
        </DocsShell>
        <Code code={previewCode} filename="button-preview.tsx" />
      </section>

      <section aria-labelledby="install-button" className="flex flex-col gap-3">
        <h2 id="install-button" className="text-xl font-semibold tracking-tight">
          Installation
        </h2>
        <Bash code="pnpm dlx shadcn@latest add @ui-sdk/button" />
      </section>

      <section aria-labelledby="usage" className="flex flex-col gap-3">
        <h2 id="usage" className="text-xl font-semibold tracking-tight">
          Usage
        </h2>
        <Code code={usageCode} filename="button-usage.tsx" />
      </section>

      <ButtonExamples />
      <ButtonApiReference />
    </article>
  )
}

function ButtonExamples() {
  return (
    <section aria-labelledby="examples" className="flex flex-col gap-8">
      <h2 id="examples" className="text-xl font-semibold tracking-tight">
        Examples
      </h2>
      <Example
        title="Variants"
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
        title="Sizes"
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
        title="Styled link"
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
        title="Dropdown trigger"
        code={dropdownCode}
        filename="button-dropdown.tsx"
        expandable
      >
        <DropdownExample />
      </Example>

      <Example
        title="Disabled"
        code={disabledCode}
        filename="button-disabled.tsx"
      >
        <Button disabled>Publish</Button>
      </Example>

      <Example
        title="Pending"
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
    <section aria-labelledby="api-reference" className="flex flex-col gap-3">
      <h2 id="api-reference" className="text-xl font-semibold tracking-tight">
        API Reference
      </h2>
      <div
        role="region"
        aria-label="Button props table"
        tabIndex={0}
        className="overflow-x-auto rounded-xl border border-border"
      >
        <table className="w-full min-w-lg text-left text-sm">
          <caption className="sr-only">Button props</caption>
          <thead className="bg-muted/40">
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
        className="self-start font-medium text-brand underline underline-offset-4"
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
