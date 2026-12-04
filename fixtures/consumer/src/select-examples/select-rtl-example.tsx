import { LanguageSelector } from "../shared-examples/language-selector"
import { SelectRtl } from "./select-rtl"

export function SelectRtlExample() {
  return (
    <LanguageSelector defaultLanguage="ar">
      <SelectRtl />
    </LanguageSelector>
  )
}
