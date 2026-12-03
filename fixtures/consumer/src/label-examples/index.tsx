import LabelDemo from "./label-demo"
import { LabelDisabled } from "./label-disabled"
import { LabelDisabledPeer } from "./label-disabled-peer"
import { LabelRtlExample } from "./label-rtl-example"
import { LabelWithCheckbox } from "./label-with-checkbox"
import { LabelWithInput } from "./label-with-input"
import { LabelWithTextarea } from "./label-with-textarea"
import { LabelWrapped } from "./label-wrapped"

export function LabelExamples() {
  return (
    <main className="grid max-w-md gap-8 p-6">
      <section aria-label="Label preview">
        <LabelDemo />
      </section>
      <section aria-label="With Input">
        <LabelWithInput />
      </section>
      <section aria-label="With Checkbox">
        <LabelWithCheckbox />
      </section>
      <section aria-label="With Textarea">
        <LabelWithTextarea />
      </section>
      <section aria-label="Disabled">
        <LabelDisabled />
      </section>
      <section aria-label="Disabled Peer">
        <LabelDisabledPeer />
      </section>
      <section aria-label="Wrapped Checkbox">
        <LabelWrapped />
      </section>
      <section aria-label="RTL">
        <LabelRtlExample />
      </section>
    </main>
  )
}
