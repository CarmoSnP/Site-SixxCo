import { useState, type ComponentType, type KeyboardEvent } from 'react'
import { useReducedMotion } from '@/app/hooks/use-reduced-motion'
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
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const reduced = useReducedMotion()
  const category = CATEGORIES[active]
  const Demo = DEMOS[category.value]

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
    document.getElementById(`tab-${CATEGORIES[next].value}`)?.focus()
  }

  return (
    <section id="servicos" className="group/explorer bg-mist py-[clamp(96px,12vw,176px)] text-ink" aria-labelledby="servicos-title">
      <div className="page">
        <SectionHead index="02" eyebrow="Serviços" titleId="servicos-title" title={<>Três frentes.<br />Uma marca.</>} tone="light" />

        <div className="mb-8 inline-flex max-w-full gap-1 overflow-x-auto rounded-full bg-white p-1" role="tablist" aria-label="Serviços" onKeyDown={onKeyDown}>
          {CATEGORIES.map((c, i) => (
            <button
              key={c.value}
              id={`tab-${c.value}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls={`panel-${c.value}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => select(i)}
              className="relative min-h-12 overflow-hidden rounded-full px-6 text-[15px] whitespace-nowrap text-stone transition-colors duration-300 hover:text-ink aria-selected:bg-ink aria-selected:text-white"
            >
              {c.label}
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
          id={`panel-${category.value}`}
          role="tabpanel"
          aria-labelledby={`tab-${category.value}`}
          className="grid gap-8 rounded-(--radius-tile) bg-white p-[clamp(20px,3vw,40px)] lg:grid-cols-[1fr_1.5fr]"
        >
          <div key={category.value} className="flex animate-word-in flex-col">
            <span className="mb-4 font-mono text-sm text-stone">0{active + 1} / 03</span>
            <h3 className="heading heading-md mb-5">{category.label}</h3>
            <p className="mb-6 max-w-sm text-lg leading-relaxed text-stone">{category.description}</p>
            <ul className="mb-8 flex flex-wrap gap-2">
              {category.deliverables.map(item => (
                <li key={item} className="rounded-full border border-line-dark px-3 py-1.5 text-sm">{item}</li>
              ))}
            </ul>
            <Button to={`/portfolio/${category.value}`} variant="dark" arrow className="mt-auto self-start">
              Ver projetos de {category.label.toLowerCase()}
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
