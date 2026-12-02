import { LanguageSelector } from "../shared-examples/language-selector"
import { ToggleRtl } from "./toggle-rtl"

export function ToggleRtlExample() {
  return (
    <LanguageSelector defaultLanguage="ar">
      <ToggleRtl />
    </LanguageSelector>
  )
}
