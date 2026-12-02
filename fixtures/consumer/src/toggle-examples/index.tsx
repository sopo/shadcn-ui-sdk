import { Toggle } from "@/design/ui/toggle"

import { ToggleControlled } from "./toggle-controlled"
import { ToggleDemo } from "./toggle-demo"
import { ToggleDisabled } from "./toggle-disabled"
import { ToggleIcon } from "./toggle-icon"
import { ToggleOutline } from "./toggle-outline"
import { ToggleRtlExample } from "./toggle-rtl-example"
import { ToggleSizes } from "./toggle-sizes"
import { ToggleText } from "./toggle-text"
import { ToggleWithButton } from "./toggle-with-button"

export function ToggleExamples() {
  return (
    <main className="grid justify-items-start gap-6 p-6">
      <ToggleDemo />
      <ToggleIcon />
      <section aria-label="Outline"><ToggleOutline /></section>
      <section aria-label="With Text"><ToggleText /></section>
      <section aria-label="Size"><ToggleSizes /></section>
      <ToggleWithButton />
      <section aria-label="Disabled">
        <ToggleDisabled />
        <fieldset>
          <legend>Formatting</legend>
          <Toggle>Bold formatting</Toggle>
        </fieldset>
      </section>
      <section aria-label="Controlled"><ToggleControlled /></section>
      <ToggleRtlExample />
    </main>
  )
}
