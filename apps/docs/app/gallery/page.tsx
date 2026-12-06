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
      {galleryProjects.map(({ title, description, href, sourceUrl, demo }) => (
        <li key={href} className={demo ? "grid items-center gap-6 py-8 sm:grid-cols-2" : "py-6"}>
          {demo && (
            <video
              aria-label={`${title} demo`}
              className="aspect-square w-full rounded-lg border bg-muted"
              width={1080}
              height={1080}
              controls
              playsInline
              preload="none"
              poster={demo.poster}
              src={demo.video}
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
