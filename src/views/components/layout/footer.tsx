import { Link } from 'react-router'
import { SITE } from '@/app/config/site'
import { useI18n } from '@/app/i18n/i18n'
import { CATEGORIES } from '@/app/services/projects'

const SOCIAL_LINKS = [
  { href: SITE.links.whatsapp, label: 'WhatsApp' },
  { href: SITE.links.instagram, label: 'Instagram' },
  { href: SITE.links.behance, label: 'Behance' },
]

const YEAR = new Date().getFullYear()

const columnTitle = 'mb-4 font-mono text-xs tracking-[.08em] text-ash uppercase'
const columnLink = 'text-white/80 transition-colors duration-200 hover:text-yellow'

export function Footer() {
  const { t } = useI18n()
  return (
    <footer className="bg-night pt-20 pb-8">
      <div className="page">
        <div className="grid gap-12 border-b border-line pb-16 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <p className="mb-3 font-mono text-xs tracking-[.08em] text-ash uppercase">{t.footer.newProject}</p>
            <a className="text-[clamp(24px,3vw,40px)] font-medium tracking-tight break-all transition-colors duration-200 hover:text-yellow" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
          </div>
          <div>
            <h4 className={columnTitle}>{t.footer.portfolio}</h4>
            <ul className="grid gap-2.5">
              {CATEGORIES.map(c => <li key={c}><Link className={columnLink} to={`/portfolio/${c}`}>{t.categories[c].label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4 className={columnTitle}>{t.footer.social}</h4>
            <ul className="grid gap-2.5">
              {SOCIAL_LINKS.map(link => <li key={link.href}><a className={columnLink} href={link.href} target="_blank" rel="noopener">{link.label}</a></li>)}
            </ul>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-6 pt-8">
          <img className="h-7 w-auto" src="/assets/img/logo.webp" alt="Sixx Co." width={900} height={209} loading="lazy" />
          <span className="text-sm text-ash">{t.footer.rights(YEAR)}</span>
        </div>
      </div>
    </footer>
  )
}
