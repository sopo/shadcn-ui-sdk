import type { ReactNode } from "react"

import DocsPagination from "@/components/docs-pagination"
import Sidenav from "@/components/sidenav"

export default function DocsLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 px-5 pt-10 sm:grid-cols-4 sm:pt-16">
      <aside className="hidden sm:block">
        <div className="sticky top-24">
          <Sidenav />
        </div>
      </aside>

      <main className="min-w-0 sm:col-span-3">
        {children}
        <DocsPagination />
      </main>
    </div>
  )
}
