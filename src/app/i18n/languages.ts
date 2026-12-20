export const LANGUAGES = [
  { code: 'pt', label: 'Português', html: 'pt-BR' },
  { code: 'en', label: 'English', html: 'en' },
  { code: 'es', label: 'Español', html: 'es' },
  { code: 'it', label: 'Italiano', html: 'it' },
] as const

export type Lang = typeof LANGUAGES[number]['code']

export const isLang = (value: unknown): value is Lang => LANGUAGES.some(l => l.code === value)

// Saved choice first, then the first browser language we support; anything else gets English (foreign visitors).
export function detectLang(saved: string | null, browser: readonly string[]): Lang {
  if (isLang(saved)) return saved
  for (const tag of browser) {
    const code = tag.slice(0, 2).toLowerCase()
    if (isLang(code)) return code
  }
  return 'en'
}
