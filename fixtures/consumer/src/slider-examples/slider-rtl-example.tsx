import { LanguageSelector } from "../shared-examples/language-selector"
import { SliderRtl } from "./slider-rtl"

export function SliderRtlExample() {
  return (
    <div className="w-full [&_[lang]]:w-full">
      <LanguageSelector defaultLanguage="ar">
        <SliderRtl />
      </LanguageSelector>
    </div>
  )
}
