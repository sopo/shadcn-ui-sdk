import { ArrowRight, Code2 } from "lucide-react"
import type { Metadata } from "next"

import Catalog from "@/components/catalog"

import { galleryProjects } from "./projects"

export const metadata: Metadata = { title: "Gallery" }

export default function GalleryPage() {
  return (
    <Catalog
      title="Gallery"
      description="Interactive projects built with UI SDK."
      emptyMessage="No projects published yet."
    >
      {galleryProjects.map(({ title, description, href, sourceUrl, screenshot }) => (
        <li key={href} className={screenshot ? "grid items-center gap-6 py-8 sm:grid-cols-2" : "py-6"}>
          {screenshot && (
            <img
              className="h-auto w-full rounded-lg border bg-muted"
              src={screenshot.src}
              alt={screenshot.alt}
              width={screenshot.width}
              height={screenshot.height}
            />
          )}
          <div className="space-y-3">
            <h2 className="text-xl font-medium tracking-tight">
              <a href={href} className="docs-nav-link">{title}</a>
            </h2>
            <p className="max-w-prose text-muted-foreground">{description}</p>
            {sourceUrl && (
              <div className="flex flex-wrap gap-2 pt-2 text-sm font-medium">
                <a href={href} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 text-primary-foreground hover:opacity-85">
                  Open studio <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a href={sourceUrl} className="inline-flex min-h-11 items-center gap-2 rounded-lg border px-4 hover:bg-muted">
                  <Code2 size={16} aria-hidden="true" /> View source on GitHub
                </a>
              </div>
            )}
          </div>
        </li>
      ))}
    </Catalog>
  )
}
