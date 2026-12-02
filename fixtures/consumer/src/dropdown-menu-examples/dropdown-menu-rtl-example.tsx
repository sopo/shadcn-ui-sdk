import { LanguageSelector } from "../shared-examples/language-selector"
import { DropdownMenuRtl } from "./dropdown-menu-rtl"

export function DropdownMenuRtlExample() {
  return (
    <LanguageSelector defaultLanguage="ar">
      <DropdownMenuRtl />
    </LanguageSelector>
  )
}
