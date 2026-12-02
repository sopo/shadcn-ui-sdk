import { DropdownMenuAvatar } from "./dropdown-menu-avatar"
import { DropdownMenuBasic } from "./dropdown-menu-basic"
import { DropdownMenuCheckboxesIcons } from "./dropdown-menu-checkboxes-icons"
import { DropdownMenuCheckboxes } from "./dropdown-menu-checkboxes"
import { DropdownMenuComplex } from "./dropdown-menu-complex"
import { DropdownMenuDemo } from "./dropdown-menu-demo"
import { DropdownMenuDestructive } from "./dropdown-menu-destructive"
import { DropdownMenuIcons } from "./dropdown-menu-icons"
import { DropdownMenuInDialog } from "./dropdown-menu-in-dialog"
import { DropdownMenuWithInset } from "./dropdown-menu-inset"
import { DropdownMenuRadioGroupDemo } from "./dropdown-menu-radio-group"
import { DropdownMenuRadioIcons } from "./dropdown-menu-radio-icons"
import { DropdownMenuRtlExample } from "./dropdown-menu-rtl-example"
import { DropdownMenuShortcuts } from "./dropdown-menu-shortcuts"
import { DropdownMenuSides } from "./dropdown-menu-sides"
import { DropdownMenuSubmenu } from "./dropdown-menu-submenu"
import { PortalContainer } from "./portal-container"
import { ProjectActions } from "./project-actions"

const examples = [
  ["Preview", DropdownMenuDemo],
  ["Basic", DropdownMenuBasic],
  ["Project Actions", ProjectActions],
  ["Sides", DropdownMenuSides],
  ["Submenu", DropdownMenuSubmenu],
  ["Portal Container", PortalContainer],
  ["Shortcuts", DropdownMenuShortcuts],
  ["Icons", DropdownMenuIcons],
  ["Checkboxes", DropdownMenuCheckboxes],
  ["Checkboxes with Icons", DropdownMenuCheckboxesIcons],
  ["Radio Group", DropdownMenuRadioGroupDemo],
  ["Radio Groups with Icons", DropdownMenuRadioIcons],
  ["Destructive", DropdownMenuDestructive],
  ["Avatar", DropdownMenuAvatar],
  ["In Dialog", DropdownMenuInDialog],
  ["Inset", DropdownMenuWithInset],
  ["Complex", DropdownMenuComplex],
  ["RTL", DropdownMenuRtlExample],
] as const

export function DropdownMenuExamples() {
  return (
    <main className="grid justify-items-center gap-8 p-6">
      {examples.map(([name, Example]) => (
        <section key={name} aria-label={name} className="grid min-h-14 place-items-center">
          <Example />
        </section>
      ))}
    </main>
  )
}
