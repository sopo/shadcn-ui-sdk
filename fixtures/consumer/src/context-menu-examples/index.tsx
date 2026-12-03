import { ContextMenuDemo } from "./context-menu-demo"
import { ContextMenuBasic } from "./context-menu-basic"
import { ContextMenuSubmenu } from "./context-menu-submenu"
import { ContextMenuShortcuts } from "./context-menu-shortcuts"
import { ContextMenuGroups } from "./context-menu-groups"
import { ContextMenuIcons } from "./context-menu-icons"
import { ContextMenuCheckboxes } from "./context-menu-checkboxes"
import { ContextMenuRadio } from "./context-menu-radio"
import { ContextMenuDestructive } from "./context-menu-destructive"
import { ContextMenuSides } from "./context-menu-sides"
import { ContextMenuRtlExample } from "./context-menu-rtl-example"
import { PortalContainer } from "./portal-container"

const examples = [
  ["Preview", ContextMenuDemo],
  ["Basic", ContextMenuBasic],
  ["Submenu", ContextMenuSubmenu],
  ["Portal Container", PortalContainer],
  ["Default Portal", () => <PortalContainer useDefaultContainer />],
  ["Shortcuts", ContextMenuShortcuts],
  ["Groups", ContextMenuGroups],
  ["Icons", ContextMenuIcons],
  ["Checkboxes", ContextMenuCheckboxes],
  ["Radio", ContextMenuRadio],
  ["Destructive", ContextMenuDestructive],
  ["Sides", ContextMenuSides],
  ["RTL", ContextMenuRtlExample],
] as const

export function ContextMenuExamples() {
  return (
    <main className="grid justify-items-center gap-8 p-6">
      {examples.map(([name, Example]) => (
        <section key={name} aria-label={name} className="grid w-full max-w-md justify-items-center">
          <Example />
        </section>
      ))}
    </main>
  )
}
