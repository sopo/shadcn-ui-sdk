import { LanguageSelector } from "../shared-examples/language-selector"
import { ToggleGroupRtl } from "./toggle-group-rtl"

export function ToggleGroupRtlExample() {
  return (
    <LanguageSelector defaultLanguage="ar">
      <ToggleGroupRtl />
    </LanguageSelector>
  )
}
