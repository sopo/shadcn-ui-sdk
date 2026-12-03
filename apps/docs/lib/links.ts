export const LINKS = {
  INSTALLATION: "/installation",
  ACCORDION: "/accordion",
  ALERT_DIALOG: "/alert-dialog",
  AVATAR: "/avatar",
  BUTTON: "/button",
  CHECKBOX: "/checkbox",
  COLLAPSIBLE: "/collapsible",
  COMBOBOX: "/combobox",
  COMMAND: "/command",
  CONTEXT_MENU: "/context-menu",
  DROPDOWN_MENU: "/dropdown-menu",
  HOVER_CARD: "/hover-card",
  POPOVER: "/popover",
  PROGRESS: "/progress",
  RADIO_GROUP: "/radio-group",
  RESIZABLE: "/resizable",
  SEPARATOR: "/separator",
  SWITCH: "/switch",
  TABS: "/tabs",
  TEXTAREA: "/textarea",
  TOAST: "/toast",
  TOGGLE: "/toggle",
  TOGGLE_GROUP: "/toggle-group",
  TOOLTIP: "/tooltip",
  TRACE: "/trace",
  GITHUB: "https://github.com/sopo/shadcn-ui-sdk",
  ISSUES: "https://github.com/sopo/shadcn-ui-sdk/issues",
} as const

export const SITE_NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: LINKS.INSTALLATION, label: "Docs" },
  { href: LINKS.BUTTON, label: "Components" },
] as const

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
    links: [
      { href: LINKS.ACCORDION, label: "Accordion" },
      { href: LINKS.ALERT_DIALOG, label: "Alert Dialog" },
      { href: LINKS.AVATAR, label: "Avatar" },
      { href: LINKS.BUTTON, label: "Button" },
      { href: LINKS.CHECKBOX, label: "Checkbox" },
      { href: LINKS.COLLAPSIBLE, label: "Collapsible" },
      { href: LINKS.COMBOBOX, label: "Combobox" },
      { href: LINKS.COMMAND, label: "Command" },
      { href: LINKS.CONTEXT_MENU, label: "Context Menu" },
      { href: LINKS.DROPDOWN_MENU, label: "Dropdown Menu" },
      { href: LINKS.HOVER_CARD, label: "Hover Card" },
      { href: LINKS.POPOVER, label: "Popover" },
      { href: LINKS.PROGRESS, label: "Progress" },
      { href: LINKS.RADIO_GROUP, label: "Radio Group" },
      { href: LINKS.RESIZABLE, label: "Resizable" },
      { href: LINKS.SEPARATOR, label: "Separator" },
      { href: LINKS.SWITCH, label: "Switch" },
      { href: LINKS.TABS, label: "Tabs" },
      { href: LINKS.TEXTAREA, label: "Textarea" },
      { href: LINKS.TOAST, label: "Toast" },
      { href: LINKS.TOGGLE, label: "Toggle" },
      { href: LINKS.TOGGLE_GROUP, label: "Toggle Group" },
      { href: LINKS.TOOLTIP, label: "Tooltip" },
      { href: LINKS.TRACE, label: "Trace" },
    ],
  },
]
