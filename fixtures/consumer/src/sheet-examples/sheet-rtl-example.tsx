import { LanguageSelector } from "../shared-examples/language-selector"
import { SheetRtl } from "./sheet-rtl"

export function SheetRtlExample() {
  return (
    <LanguageSelector defaultLanguage="ar">
      <SheetRtl />
    </LanguageSelector>
  )
}
