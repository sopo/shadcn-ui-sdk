import { SelectAlignItem } from "./select-align-item"
import { SelectDemo } from "./select-demo"
import { SelectDisabled } from "./select-disabled"
import { SelectGroups } from "./select-groups"
import { SelectInvalid } from "./select-invalid"
import { SelectPlacement } from "./select-placement"
import { SelectRtlExample } from "./select-rtl-example"
import { SelectScrollable } from "./select-scrollable"

export function SelectExamples() {
  return (
    <main className="grid justify-items-center gap-8 p-8">
      <section aria-label="Demo"><SelectDemo /></section>
      <section aria-label="Align Item With Trigger"><SelectAlignItem /></section>
      <section aria-label="Groups"><SelectGroups /></section>
      <section aria-label="Scrollable"><SelectScrollable /></section>
      <section aria-label="Disabled"><SelectDisabled /></section>
      <section aria-label="Invalid"><SelectInvalid /></section>
      <section aria-label="RTL"><SelectRtlExample /></section>
      <section aria-label="LTR placement"><SelectPlacement dir="ltr" /></section>
      <section aria-label="RTL placement"><SelectPlacement dir="rtl" /></section>
    </main>
  )
}
