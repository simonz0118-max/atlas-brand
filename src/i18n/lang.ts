import { createContext, useContext } from 'react'
import type { Lang } from './translations'

const STORAGE_KEY = 'atlas-lang'

interface LanguageContextValue {
  lang: Lang
  setLang: (l: Lang) => void
}

export const LanguageContext = createContext<LanguageContextValue>({
  lang: 'fr',
  setLang: () => {},
})

export function detectLang(): Lang {
  if (typeof window === 'undefined') return 'fr'
  const stored = localStorage.getItem(STORAGE_KEY) as Lang | null
  if (stored === 'zh' || stored === 'fr' || stored === 'en') return stored
  const nav = navigator.language.toLowerCase()
  if (nav.startsWith('zh')) return 'zh'
  if (nav.startsWith('fr')) return 'fr'
  return 'en'
}

export function persistLang(l: Lang) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, l)
  }
}

export function useLang() {
  return useContext(LanguageContext)
}
