import { LanguageSelector } from "../shared-examples/language-selector"
import { TextareaRtl } from "./textarea-rtl"

export function TextareaRtlExample() {
  return (
    <LanguageSelector defaultLanguage="ar">
      <TextareaRtl />
    </LanguageSelector>
  )
}
