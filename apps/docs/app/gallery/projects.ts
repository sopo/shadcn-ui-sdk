import { LINKS } from "@/lib/links"

type GalleryProject = {
  title: string
  description: string
  href: string
  sourceUrl?: string
  demo?: { video: string; poster: string }
}

export const typeFoundrySource = `${LINKS.GITHUB}/tree/main/apps/docs/app/gallery/type-foundry`

export const galleryProjects: readonly GalleryProject[] = [
  {
    title: "Type Foundry",
    description: "Shape each letter by hand, move light across the print, and export your word as a poster or a seamless loop.",
    href: "/gallery/type-foundry",
    sourceUrl: typeFoundrySource,
    demo: { video: "/type-foundry/demo.mp4", poster: "/type-foundry/demo.webp" },
  },
]
