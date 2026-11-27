import { NavLink } from 'react-router'
import { PROJECTS } from '@/app/content/projects'
import { cn } from '@/app/lib/cn'
import { CATEGORIES, countByCategory } from '@/app/services/projects'

const TABS = [
  { to: '/portfolio', label: 'Todos', count: PROJECTS.length },
  ...CATEGORIES.map(c => ({ to: `/portfolio/${c.value}`, label: c.label, count: countByCategory(PROJECTS, c.value) })),
]

export function CategoryTabs() {
  return (
    <nav className="mb-12 max-w-full overflow-x-auto" aria-label="Categorias do portfólio">
      <div className="inline-flex gap-1 rounded-full bg-graphite p-1">
        {TABS.map(tab => (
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
