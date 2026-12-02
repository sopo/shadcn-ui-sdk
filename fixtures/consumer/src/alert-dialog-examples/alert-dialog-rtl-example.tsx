import { LanguageSelector } from "../shared-examples/language-selector"
import { AlertDialogRtl } from "./alert-dialog-rtl"

export function AlertDialogRtlExample() {
  return (
    <LanguageSelector defaultLanguage="ar">
      <AlertDialogRtl />
    </LanguageSelector>
  )
}
