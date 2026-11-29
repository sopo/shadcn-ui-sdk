import type { ReactNode } from "react"

import Sidenav from "@/components/sidenav"

export default function DocsLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 px-4 pt-10 [--docs-section-offset:6rem] sm:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] xl:max-w-6xl xl:grid-cols-[12rem_minmax(0,1fr)]">
      <aside className="sticky top-[calc(var(--header-height)+0.6rem)] hidden max-h-[calc(100svh-var(--header-height)-1.2rem)] self-start overflow-y-auto overscroll-contain sm:block">
        <Sidenav />
      </aside>

      <main className="min-w-0">{children}</main>
    </div>
  )
}
