import { LanguageSelector } from "../shared-examples/language-selector"
import { ScrollAreaRtl } from "./scroll-area-rtl"

export function ScrollAreaRtlExample() {
  return (
    <LanguageSelector defaultLanguage="ar">
      <ScrollAreaRtl />
    </LanguageSelector>
  )
}
