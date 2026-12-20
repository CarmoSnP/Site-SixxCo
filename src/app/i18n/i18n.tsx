import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { en } from './en'
import { es } from './es'
import { it } from './it'
import { LANGUAGES, detectLang, type Lang } from './languages'
import { pt, type Dict } from './pt'

const DICTS: Record<Lang, Dict> = { pt, en, es, it }
const STORAGE_KEY = 'sixx-lang'

interface I18n {
  lang: Lang
  setLang: (lang: Lang) => void
  t: Dict
}

const I18nContext = createContext<I18n | null>(null)

const readSaved = () => {
  try { return localStorage.getItem(STORAGE_KEY) } catch { return null }
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => detectLang(readSaved(), navigator.languages ?? [navigator.language]))

  useEffect(() => {
    document.documentElement.lang = LANGUAGES.find(l => l.code === lang)!.html
  }, [lang])

  const value = useMemo<I18n>(() => ({
    lang,
    t: DICTS[lang],
    setLang: next => {
      setLangState(next)
      try { localStorage.setItem(STORAGE_KEY, next) } catch { /* private mode: choice lasts this visit only */ }
    },
  }), [lang])

  return <I18nContext value={value}>{children}</I18nContext>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside <I18nProvider>')
  return ctx
}
