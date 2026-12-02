import { LanguageSelector } from "../shared-examples/language-selector"
import { CollapsibleRtl } from "./collapsible-rtl"

export function CollapsibleRtlExample() {
  return (
    <LanguageSelector defaultLanguage="ar">
      <CollapsibleRtl />
    </LanguageSelector>
  )
}
