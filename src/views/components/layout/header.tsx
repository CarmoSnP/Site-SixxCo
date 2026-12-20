import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { useScrolled } from '@/app/hooks/use-scrolled'
import { useI18n } from '@/app/i18n/i18n'
import { cn } from '@/app/lib/cn'
import { Button } from '@/views/components/ui/button'
import { LanguageSwitcher } from './language-switcher'
import { MainNav } from './main-nav'

export function Header() {
  const { t } = useI18n()
  const scrolled = useScrolled(24)
  // light-themed pages need the dark pill from the top, or the white nav disappears
  const lightPage = useLocation().pathname.startsWith('/orcamentos/streamer')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  return (
    <header className="fixed inset-x-0 top-3 z-50 md:top-4">
      <div className="page flex items-center gap-2">
        <LanguageSwitcher />
        <div className="relative flex h-16 min-w-0 flex-1 items-center justify-between gap-4 pr-2 pl-5">
          <span
            className={cn(
              'absolute inset-0 -z-1 rounded-full border transition-[background-color,border-color] duration-300',
              scrolled || menuOpen || lightPage ? 'border-line bg-night/80 backdrop-blur-xl' : 'border-transparent',
            )}
            aria-hidden="true"
          />
          <Link className="flex-none" to="/" aria-label={t.header.homeLabel} onClick={() => setMenuOpen(false)}>
            <img className="h-6 w-auto" src="/assets/img/logo.webp" alt="Sixx Co." width={900} height={209} />
          </Link>
          <MainNav open={menuOpen} onNavigate={() => setMenuOpen(false)} />
          <div className="flex items-center gap-2">
            <Button href="#contato" arrow className="max-sm:hidden">{t.header.cta}</Button>
            <button
              className="group relative size-12 rounded-full bg-white/8 md:hidden"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="main-nav"
              aria-label={menuOpen ? t.header.closeMenu : t.header.openMenu}
              onClick={() => setMenuOpen(open => !open)}
            >
              <span className="absolute inset-x-3.5 top-5 h-0.5 rounded bg-white transition-[top,rotate] duration-300 ease-brand group-aria-expanded:top-5.75 group-aria-expanded:rotate-45" />
              <span className="absolute inset-x-3.5 top-6.5 h-0.5 rounded bg-white transition-[top,rotate] duration-300 ease-brand group-aria-expanded:top-5.75 group-aria-expanded:-rotate-45" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
