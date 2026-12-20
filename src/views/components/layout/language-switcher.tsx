import { useEffect, useRef, useState } from 'react'
import { useI18n } from '@/app/i18n/i18n'
import { LANGUAGES, type Lang } from '@/app/i18n/languages'
import { cn } from '@/app/lib/cn'

// Flags are inline SVG: Windows does not render flag emoji (it shows "BR", "US"...).
function Flag({ lang }: { lang: Lang }) {
  return (
    <svg className="h-4 w-6 flex-none overflow-hidden rounded-[3px] ring-1 ring-white/20" viewBox="0 0 30 20" aria-hidden="true">
      {lang === 'pt' && (
        <>
          <rect width="30" height="20" fill="#009c3b" />
          <path d="M15 2.6 27 10 15 17.4 3 10z" fill="#ffdf00" />
          <circle cx="15" cy="10" r="4.6" fill="#002776" />
          <path d="M10.5 9.2c3-.9 6.2-.5 9 1.1" stroke="#fff" strokeWidth=".9" fill="none" />
        </>
      )}
      {lang === 'en' && (
        <>
          <rect width="30" height="20" fill="#b22234" />
          {[1, 3, 5, 7, 9, 11].map(i => <rect key={i} y={(i * 20) / 13} width="30" height={20 / 13} fill="#fff" />)}
          <rect width="12" height={(7 * 20) / 13} fill="#3c3b6e" />
        </>
      )}
      {lang === 'es' && (
        <>
          <rect width="30" height="20" fill="#aa151b" />
          <rect y="5" width="30" height="10" fill="#f1bf00" />
        </>
      )}
      {lang === 'it' && (
        <>
          <rect width="10" height="20" fill="#009246" />
          <rect x="10" width="10" height="20" fill="#fff" />
          <rect x="20" width="10" height="20" fill="#ce2b37" />
        </>
      )}
    </svg>
  )
}

export function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const current = LANGUAGES.find(l => l.code === lang)!

  useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    addEventListener('pointerdown', onPointer)
    addEventListener('keydown', onKey)
    return () => {
      removeEventListener('pointerdown', onPointer)
      removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={ref} className="relative flex-none">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="language-menu"
        aria-label={`${t.header.language}: ${current.label}`}
        onClick={() => setOpen(o => !o)}
        className="flex h-16 items-center gap-2 rounded-full border border-line bg-night/80 px-4 backdrop-blur-xl transition-colors duration-200 hover:border-white/30"
      >
        <Flag lang={lang} />
        <span className="text-sm font-medium uppercase">{lang}</span>
        <svg className={cn('size-3 transition-transform duration-300', open && 'rotate-180')} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M2.5 4.5 6 8l3.5-3.5" />
        </svg>
      </button>

      <ul
        id="language-menu"
        className={cn(
          'absolute top-full left-0 mt-2 grid min-w-48 origin-top gap-0.5 rounded-2xl border border-line bg-night/95 p-1.5 shadow-[0_24px_48px_-16px_rgba(0,0,0,.7)] backdrop-blur-xl transition-[opacity,scale] duration-200',
          open ? 'scale-y-100 opacity-100' : 'pointer-events-none invisible scale-y-90 opacity-0',
        )}
      >
        {LANGUAGES.map(l => (
          <li key={l.code}>
            <button
              type="button"
              lang={l.html}
              aria-current={l.code === lang}
              onClick={() => { setLang(l.code); setOpen(false) }}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-white/85 transition-colors hover:bg-white/8 aria-[current=true]:bg-yellow aria-[current=true]:text-ink"
            >
              <Flag lang={l.code} />
              {l.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
