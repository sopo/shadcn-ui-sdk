import { LanguageSelector } from "../shared-examples/language-selector"
import { DialogRtl } from "./dialog-rtl"

export function DialogRtlExample() {
  return (
    <LanguageSelector defaultLanguage="ar">
      <DialogRtl />
    </LanguageSelector>
  )
}
