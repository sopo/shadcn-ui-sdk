import { LanguageSelector } from "../shared-examples/language-selector"
import { HoverCardRtl } from "./hover-card-rtl"

export function HoverCardRtlExample() {
  return (
    <LanguageSelector defaultLanguage="ar">
      <HoverCardRtl />
    </LanguageSelector>
  )
}
