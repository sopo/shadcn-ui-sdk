import type { Metadata } from "next"

import Bash from "@/components/bash"
import Catalog from "@/components/catalog"
import registry from "@/public/r/registry.json"

export const metadata: Metadata = { title: "Blocks" }

const blocks: { name: string; title?: string; description?: string }[] = registry.items

export default function BlocksPage() {
  return (
    <Catalog
      title="Blocks"
      description="Installable layouts and screens for shadcn/ui projects using the UI SDK base."
      emptyMessage="No blocks published yet."
    >
      {blocks.map(({ name, title, description }) => (
        <li key={name} className="flex flex-col gap-3 py-6">
          <h2 className="text-lg font-medium">{title ?? name}</h2>
          {description && <p className="text-muted-foreground">{description}</p>}
          <Bash code={`pnpm dlx shadcn@latest add @ui-sdk/${name}`} />
        </li>
      ))}
    </Catalog>
  )
}
