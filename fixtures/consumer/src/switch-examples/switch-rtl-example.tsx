import { LanguageSelector } from "./language-selector"
import { SwitchRtl } from "./switch-rtl"

export function SwitchRtlExample() {
  return (
    <LanguageSelector defaultLanguage="ar">
      <SwitchRtl />
    </LanguageSelector>
  )
}
