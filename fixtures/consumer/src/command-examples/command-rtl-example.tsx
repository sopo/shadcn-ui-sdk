"use client"

import { LanguageSelector } from "../shared-examples/language-selector"

import { CommandRtl } from "./command-rtl"

export function CommandRtlExample() {
  return (
    <LanguageSelector defaultLanguage="ar">
      <CommandRtl />
    </LanguageSelector>
  )
}
