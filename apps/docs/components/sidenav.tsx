"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { LINKS } from "@/lib/links"
import { cn } from "@/lib/utils"

const sections = [
  {
    title: "Docs",
    links: [
      { href: LINKS.DOCS, label: "Introduction" },
      { href: LINKS.INSTALLATION, label: "Installation" },
    ],
  },
  {
    title: "Components",
    links: [{ href: LINKS.BUTTON, label: "Button" }],
  },
]

export default function Sidenav({
  onNavigate,
}: {
  onNavigate?: () => void
}) {
  const pathname = usePathname()

  return (
    <nav aria-label="Documentation" className="flex flex-col gap-8">
      {sections.map((section) => (
        <div key={section.title} className="flex flex-col gap-2">
          <h2 className="px-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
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
                  "rounded-md px-3 py-2 text-sm transition-colors",
                  isActive
                    ? "bg-brand-subtle font-medium text-brand"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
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
