"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { DOCS_SECTIONS } from "@/lib/links"
import { cn } from "@/lib/utils"

export default function Sidenav({
  onNavigate,
}: {
  onNavigate?: () => void
}) {
  const pathname = usePathname()

  return (
    <nav aria-label="Documentation" className="flex flex-col gap-6 sm:gap-4">
      {DOCS_SECTIONS.map((section) => (
        <div key={section.title} className="flex flex-col gap-1 sm:gap-0.5">
          <h2 className="text-xs font-medium uppercase text-muted-foreground sm:flex sm:min-h-6 sm:items-center sm:px-2 sm:normal-case">
            {section.title}
          </h2>
          {section.links.map((link) => {
            const isActive = pathname === link.href

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex min-h-11 w-fit max-w-full items-center rounded-xs text-sm transition-colors sm:min-h-[1.875rem] sm:rounded-md sm:border sm:border-transparent sm:px-2 sm:text-[0.8rem] sm:leading-5 sm:focus-visible:-outline-offset-2",
                  isActive
                    ? "font-medium text-foreground sm:border-accent sm:bg-accent"
                    : "text-muted-foreground hover:text-foreground sm:text-foreground sm:hover:bg-accent",
                )}
                onClick={onNavigate}
              >
                {link.label}
              </Link>
            )
          })}
        </div>
      ))}
    </nav>
  )
}
