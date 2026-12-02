"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

const languages = [
  ["ar", "Arabic (العربية)"],
  ["en", "English"],
  ["he", "Hebrew (עברית)"],
] as const

type Language = (typeof languages)[number][0]

export type Translations = Record<
  Language,
  { dir: "ltr" | "rtl"; values: Record<string, string> }
>

const LanguageContext = createContext<Language | undefined>(undefined)

export function useTranslation(translations: Translations, defaultLanguage: Language) {
  const { dir, values: t } = translations[useContext(LanguageContext) ?? defaultLanguage]
  return { dir, t }
}

export function LanguageSelector({
  children,
  defaultLanguage,
}: {
  children: ReactNode
  defaultLanguage: Language
}) {
  const [language, setLanguage] = useState(defaultLanguage)

  return (
    <LanguageContext value={language}>
      <div className="grid justify-items-center gap-4">
        <select
          aria-label="Language"
          className="rounded-md border border-input bg-background px-2 py-1 text-sm"
          value={language}
          onChange={(event) => {
            const selected = languages.find(([value]) => value === event.currentTarget.value)
            if (selected) setLanguage(selected[0])
          }}
        >
          {languages.map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
        <div lang={language} dir={language === "en" ? "ltr" : "rtl"} className="min-w-0 max-w-full">{children}</div>
      </div>
    </LanguageContext>
  )
}
