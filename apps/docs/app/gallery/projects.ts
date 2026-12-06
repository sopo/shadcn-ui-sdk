import { LINKS } from "@/lib/links"

type GalleryProject = {
  title: string
  description: string
  href: string
  sourceUrl?: string
  screenshot?: { src: string; alt: string; width: number; height: number }
}

export const typeFoundrySource = `${LINKS.GITHUB}/tree/main/apps/docs/app/gallery/type-foundry`

export const galleryProjects: readonly GalleryProject[] = [
  {
    title: "Type Foundry",
    description: "Shape each letter by hand, move light across the print, and export your word as a poster or a seamless loop.",
    href: "/gallery/type-foundry",
    sourceUrl: typeFoundrySource,
    screenshot: {
      src: "/type-foundry/studio.webp",
      alt: "Type Foundry editor showing the layered word FOLD with the O selected for width adjustment",
      width: 1590,
      height: 1140,
    },
  },
]
