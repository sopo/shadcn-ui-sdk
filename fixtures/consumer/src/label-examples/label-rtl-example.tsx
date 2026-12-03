import { LanguageSelector } from "../shared-examples/language-selector"
import { LabelRtl } from "./label-rtl"

export function LabelRtlExample() {
  return (
    <LanguageSelector defaultLanguage="ar">
      <LabelRtl />
    </LanguageSelector>
  )
}
