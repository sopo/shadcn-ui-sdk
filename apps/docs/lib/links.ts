export const LINKS = {
  INSTALLATION: "/installation",
  BUTTON: "/button",
  GITHUB: "https://github.com/sopo/shadcn-ui-sdk",
  ISSUES: "https://github.com/sopo/shadcn-ui-sdk/issues",
} as const

export const DOCS_SECTIONS: {
  title: string
  links: { href: string; label: string }[]
}[] = [
  {
    title: "Docs",
    links: [{ href: LINKS.INSTALLATION, label: "Installation" }],
  },
  {
    title: "Components",
    links: [{ href: LINKS.BUTTON, label: "Button" }],
  },
]
