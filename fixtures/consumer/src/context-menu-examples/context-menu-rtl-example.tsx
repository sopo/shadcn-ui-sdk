import { LanguageSelector } from "../shared-examples/language-selector"
import { ContextMenuRtl } from "./context-menu-rtl"

export function ContextMenuRtlExample() {
  return (
    <LanguageSelector defaultLanguage="ar">
      <ContextMenuRtl />
    </LanguageSelector>
  )
}
