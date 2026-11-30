"use client"

import { createContext, useContext, useState } from "react"
import { Button } from "@/design/ui/stock-button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/design/ui/tooltip"

const languages = [
  ["ar", "Arabic (العربية)"],
  ["en", "English"],
  ["he", "Hebrew (עברית)"],
] as const

type Language = (typeof languages)[number][0]
type Translations = Record<Language, { dir: "ltr" | "rtl"; values: Record<string, string> }>

const LanguageContext = createContext<Language | undefined>(undefined)

function useTranslation(translations: Translations, defaultLanguage: Language) {
  const { dir, values: t } = translations[useContext(LanguageContext) ?? defaultLanguage]
  return { dir, t }
}

const translations: Translations = {
  en: {
    dir: "ltr",
    values: {
      content: "Add to library",
      "inline-start": "Inline Start",
      left: "Left",
      top: "Top",
      bottom: "Bottom",
      right: "Right",
      "inline-end": "Inline End",
    },
  },
  ar: {
    dir: "rtl",
    values: {
      content: "إضافة إلى المكتبة",
      "inline-start": "بداية السطر",
      left: "يسار",
      top: "أعلى",
      bottom: "أسفل",
      right: "يمين",
      "inline-end": "نهاية السطر",
    },
  },
  he: {
    dir: "rtl",
    values: {
      content: "הוסף לספרייה",
      "inline-start": "תחילת השורה",
      left: "שמאל",
      top: "למעלה",
      bottom: "למטה",
      right: "ימין",
      "inline-end": "סוף השורה",
    },
  },
}

const physicalSides = ["left", "top", "bottom", "right"] as const
const logicalSides = ["inline-start", "inline-end"] as const

export function TooltipRtl() {
  const { dir, t } = useTranslation(translations, "ar")

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap justify-center gap-2">
        {physicalSides.map((side) => (
          <Tooltip key={side}>
            <TooltipTrigger render={<Button variant="outline" />}>
              {t[side]}
            </TooltipTrigger>
            <TooltipContent side={side} dir={dir}>
              {t.content}
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {logicalSides.map((side) => (
          <Tooltip key={side}>
            <TooltipTrigger render={<Button variant="outline" />}>
              {t[side]}
            </TooltipTrigger>
            <TooltipContent side={side} dir={dir}>
              {t.content}
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </div>
  )
}

export function TooltipLanguageExample() {
  const [language, setLanguage] = useState<Language>("ar")

  return (
    <LanguageContext value={language}>
      <div className="grid justify-items-center gap-4">
        <select
          aria-label="Language"
          className="rounded-md border border-input bg-background px-2 py-1 text-sm"
          value={language}
          onChange={(event) => setLanguage(event.currentTarget.value as Language)}
        >
          {languages.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
        <TooltipRtl />
      </div>
    </LanguageContext>
  )
}
