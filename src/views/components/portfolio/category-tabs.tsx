import { NavLink } from 'react-router'
import { PROJECTS } from '@/app/content/projects'
import { useI18n } from '@/app/i18n/i18n'
import { cn } from '@/app/lib/cn'
import { CATEGORIES, countByCategory } from '@/app/services/projects'

export function CategoryTabs() {
  const { t } = useI18n()
  const tabs = [
    { to: '/portfolio', label: t.portfolio.all, count: PROJECTS.length },
    ...CATEGORIES.map(c => ({ to: `/portfolio/${c}`, label: t.categories[c].label, count: countByCategory(PROJECTS, c) })),
  ]

  return (
    <nav className="mb-12 max-w-full overflow-x-auto" aria-label={t.portfolio.tabsLabel}>
      <div className="inline-flex gap-1 rounded-full bg-graphite p-1">
        {tabs.map(tab => (
          <NavLink
            key={tab.to}
            to={tab.to}
            end
            preventScrollReset
            className={cn(
              'group flex min-h-11 items-center gap-1.5 rounded-full px-3.5 text-sm sm:gap-2 sm:px-5 sm:text-[15px] whitespace-nowrap text-ash transition-colors duration-300',
              'hover:text-white aria-[current=page]:bg-yellow aria-[current=page]:text-ink',
            )}
          >
            {tab.label}
            <span className="font-mono text-xs opacity-60">{tab.count}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
