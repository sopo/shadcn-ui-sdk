import {
  ComboboxEmptyGroup,
  ComboboxLabelOnly,
  ComboboxObjectForm,
  ComboboxSeparateTrigger,
  ComboboxWrappedChips,
} from "../combobox-regressions"
import { ComboboxAutoHighlight } from "./combobox-auto-highlight"
import { ComboboxBasic } from "./combobox-basic"
import { ComboboxWithClear } from "./combobox-clear"
import { ComboboxWithCustomItems } from "./combobox-custom-items"
import { ComboboxDisabled } from "./combobox-disabled"
import { ComboboxWithGroupsAndSeparator } from "./combobox-groups"
import { ComboxboxInputGroup } from "./combobox-input-group"
import { ComboboxInvalid } from "./combobox-invalid"
import { ComboboxMultiple } from "./combobox-multiple"
import { ComboboxPopup } from "./combobox-popup"
import { ComboboxRtlExample } from "./combobox-rtl-example"

const examples = [
  { name: "Basic", Component: ComboboxBasic },
  { name: "Auto Highlight", Component: ComboboxAutoHighlight },
  { name: "Clear Button", Component: ComboboxWithClear },
  { name: "Disabled", Component: ComboboxDisabled },
  { name: "Invalid", Component: ComboboxInvalid },
  { name: "Groups", Component: ComboboxWithGroupsAndSeparator },
  { name: "Custom Items", Component: ComboboxWithCustomItems },
  { name: "Input Group", Component: ComboxboxInputGroup },
  { name: "Multiple", Component: ComboboxMultiple },
  { name: "Popup", Component: ComboboxPopup },
  { name: "RTL", Component: ComboboxRtlExample },
]

export function ComboboxExamples() {
  return (
    <main className="grid w-full max-w-sm gap-6 p-6">
      <ComboboxObjectForm />
      <ComboboxWrappedChips />
      <ComboboxSeparateTrigger />
      <ComboboxLabelOnly />
      <ComboboxEmptyGroup />
      {examples.map(({ name, Component }) => (
        <section key={name} aria-label={name}>
          <Component />
        </section>
      ))}
    </main>
  )
}
