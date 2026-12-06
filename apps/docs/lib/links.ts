export const LINKS = {
  BLOCKS: "/blocks",
  GALLERY: "/gallery",
  INSTALLATION: "/installation",
  GITHUB: "https://github.com/sopo/shadcn-ui-sdk",
  ISSUES: "https://github.com/sopo/shadcn-ui-sdk/issues",
} as const

export const SITE_NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: LINKS.BLOCKS, label: "Blocks" },
  { href: LINKS.GALLERY, label: "Gallery" },
  { href: LINKS.INSTALLATION, label: "Installation" },
] as const
