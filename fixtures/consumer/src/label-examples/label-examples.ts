import { LabelDisabled } from "./label-disabled"
import { LabelDisabledPeer } from "./label-disabled-peer"
import { LabelInField } from "./label-in-field"
import { LabelRtlExample } from "./label-rtl-example"
import { LabelWithCheckbox } from "./label-with-checkbox"
import { LabelWithInput } from "./label-with-input"
import { LabelWithTextarea } from "./label-with-textarea"
import { LabelWrapped } from "./label-wrapped"

export const labelExamples = [
  { id: "label-in-field", title: "Label in Field", filenames: ["label-in-field.tsx"], Component: LabelInField },
  { id: "with-input", title: "With Input", filenames: ["label-with-input.tsx"], Component: LabelWithInput },
  { id: "with-checkbox", title: "With Checkbox", filenames: ["label-with-checkbox.tsx"], Component: LabelWithCheckbox },
  { id: "with-textarea", title: "With Textarea", filenames: ["label-with-textarea.tsx"], Component: LabelWithTextarea },
  { id: "wrapped-checkbox", title: "Wrapped Checkbox", filenames: ["label-wrapped.tsx"], Component: LabelWrapped },
  { id: "disabled", title: "Disabled", filenames: ["label-disabled.tsx"], Component: LabelDisabled },
  { id: "disabled-peer", title: "Disabled Peer", filenames: ["label-disabled-peer.tsx"], Component: LabelDisabledPeer },
  {
    id: "rtl",
    title: "RTL",
    filenames: ["label-rtl-example.tsx", "label-rtl.tsx", "language-selector.tsx"],
    Component: LabelRtlExample,
  },
] as const
