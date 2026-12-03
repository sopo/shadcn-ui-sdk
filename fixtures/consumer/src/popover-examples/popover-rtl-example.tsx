import { LanguageSelector } from "../shared-examples/language-selector"
import { PopoverRtl } from "./popover-rtl"

export function PopoverRtlExample() {
  return (
    <LanguageSelector defaultLanguage="ar">
      <PopoverRtl />
    </LanguageSelector>
  )
}
