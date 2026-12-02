import { LanguageSelector } from "../shared-examples/language-selector"
import { ResizableRtl } from "./resizable-rtl"

export function ResizableRtlExample() {
  return (
    <LanguageSelector defaultLanguage="ar">
      <ResizableRtl />
    </LanguageSelector>
  )
}
