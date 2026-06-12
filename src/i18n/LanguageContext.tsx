import { useState, type ReactNode } from 'react'
import { detectLang, LanguageContext, persistLang } from './lang'
import type { Lang } from './translations'

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => detectLang())

  const setLang = (l: Lang) => {
    setLangState(l)
    persistLang(l)
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  )
}
