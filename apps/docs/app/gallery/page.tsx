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
      {galleryProjects.map(({ title, description, href }) => (
        <li key={href} className="flex flex-col gap-2 py-6">
          <h2 className="text-lg font-medium">
            <a href={href} className="docs-nav-link">{title}</a>
          </h2>
          <p className="text-muted-foreground">{description}</p>
        </li>
      ))}
    </Catalog>
  )
}
