import { NavLink } from 'react-router'
import { useI18n } from '@/app/i18n/i18n'
import { cn } from '@/app/lib/cn'

const linkClass = cn(
  'rounded-full px-4 py-2 text-[15px] text-ash transition-colors duration-200 hover:text-white',
  'aria-[current=page]:bg-white/8 aria-[current=page]:text-white',
  'max-md:rounded-none max-md:border-b max-md:border-line max-md:px-0 max-md:py-5 max-md:font-display max-md:text-4xl max-md:tracking-tight max-md:aria-[current=page]:bg-transparent',
)

interface MainNavProps {
  open: boolean
  onNavigate: () => void
}

export function MainNav({ open, onNavigate }: MainNavProps) {
  const { t } = useI18n()
  const links = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/portfolio', label: t.nav.portfolio, end: false },
    { to: '/orcamentos', label: t.nav.budgets, end: false },
  ]

  return (
    <nav
      id="main-nav"
      aria-label={t.nav.label}
      className={cn(
        'flex items-center gap-1',
        'max-md:fixed max-md:inset-x-0 max-md:top-0 max-md:-z-1 max-md:h-svh max-md:flex-col max-md:items-stretch max-md:gap-0 max-md:bg-night max-md:px-(--gutter) max-md:pt-28',
        'max-md:transition-[opacity,visibility] max-md:duration-300',
        open ? 'max-md:visible max-md:opacity-100' : 'max-md:invisible max-md:opacity-0',
      )}
    >
      {links.map(link => (
        <NavLink key={link.to} to={link.to} end={link.end} className={linkClass} onClick={onNavigate}>{link.label}</NavLink>
      ))}
      <a href="#contato" className={linkClass} onClick={onNavigate}>{t.nav.contact}</a>
    </nav>
  )
}
