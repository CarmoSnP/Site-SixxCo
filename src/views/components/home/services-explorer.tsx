import { useState, type ComponentType, type KeyboardEvent } from 'react'
import { useReducedMotion } from '@/app/hooks/use-reduced-motion'
import { useI18n } from '@/app/i18n/i18n'
import { CATEGORIES } from '@/app/services/projects'
import type { ProjectCategory } from '@/app/types/project'
import { Button } from '@/views/components/ui/button'
import { SectionHead } from '@/views/components/ui/section-head'
import { DesignDemo } from './demos/design-demo'
import { MotionDemo } from './demos/motion-demo'
import { SitesDemo } from './demos/sites-demo'

const DEMOS: Record<ProjectCategory, ComponentType> = {
  sites: SitesDemo,
  design: DesignDemo,
  motion: MotionDemo,
}

export function ServicesExplorer() {
  const { t } = useI18n()
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const reduced = useReducedMotion()
  const category = CATEGORIES[active]
  const text = t.categories[category]
  const Demo = DEMOS[category]

  const select = (index: number) => {
    const next = (index + CATEGORIES.length) % CATEGORIES.length
    setAuto(false)
    setActive(next)
    return next
  }

  const onKeyDown = (e: KeyboardEvent) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    const next = select(active + step)
    document.getElementById(`tab-${CATEGORIES[next]}`)?.focus()
  }

  return (
    <section id="servicos" className="group/explorer bg-mist py-[clamp(96px,12vw,176px)] text-ink" aria-labelledby="servicos-title">
      <div className="page">
        <SectionHead index="02" eyebrow={t.services.eyebrow} titleId="servicos-title" title={<>{t.services.title[0]}<br />{t.services.title[1]}</>} tone="light" />

        <div className="mb-8 inline-flex max-w-full gap-1 overflow-x-auto rounded-full bg-white p-1" role="tablist" aria-label={t.services.tabsLabel} onKeyDown={onKeyDown}>
          {CATEGORIES.map((c, i) => (
            <button
              key={c}
              id={`tab-${c}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls={`panel-${c}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => select(i)}
              className="relative min-h-12 overflow-hidden rounded-full px-6 text-[15px] whitespace-nowrap text-stone transition-colors duration-300 hover:text-ink aria-selected:bg-ink aria-selected:text-white"
            >
              {t.categories[c].label}
              {i === active && auto && !reduced && (
                <span
                  key={active}
                  className="absolute inset-x-4 bottom-1.5 h-0.5 origin-left animate-tab-progress rounded bg-yellow group-hover/explorer:[animation-play-state:paused] group-focus-within/explorer:[animation-play-state:paused]"
                  onAnimationEnd={() => setActive(a => (a + 1) % CATEGORIES.length)}
                />
              )}
            </button>
          ))}
        </div>

        <div
          id={`panel-${category}`}
          role="tabpanel"
          aria-labelledby={`tab-${category}`}
          className="grid gap-8 rounded-(--radius-tile) bg-white p-[clamp(20px,3vw,40px)] lg:grid-cols-[1fr_1.5fr]"
        >
          <div key={category} className="flex animate-word-in flex-col">
            <span className="mb-4 font-mono text-sm text-stone">0{active + 1} / 03</span>
            <h3 className="heading heading-md mb-5">{text.label}</h3>
            <p className="mb-6 max-w-sm text-lg leading-relaxed text-stone">{text.description}</p>
            <ul className="mb-8 flex flex-wrap gap-2">
              {text.deliverables.map(item => (
                <li key={item} className="rounded-full border border-line-dark px-3 py-1.5 text-sm">{item}</li>
              ))}
            </ul>
            <Button to={`/portfolio/${category}`} variant="dark" arrow className="mt-auto self-start">
              {t.services.viewProjects(text.label)}
            </Button>
          </div>
          <div className="rounded-(--radius-media) bg-mist p-4 md:p-6">
            <Demo />
          </div>
        </div>
      </div>
    </section>
  )
}
