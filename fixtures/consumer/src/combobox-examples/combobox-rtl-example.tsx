"use client"

import { LanguageSelector } from "../shared-examples/language-selector"

import { ComboboxRtl } from "./combobox-rtl"

export function ComboboxRtlExample() {
  return (
    <LanguageSelector defaultLanguage="ar">
      <ComboboxRtl />
    </LanguageSelector>
  )
}
