import { useRef, useState } from 'react'
import { useInView } from '@/app/hooks/use-in-view'
import { useReducedMotion } from '@/app/hooks/use-reduced-motion'
import { useScrollProgress } from '@/app/hooks/use-scroll-progress'
import { useTimeline } from '@/app/hooks/use-timeline'
import { useI18n } from '@/app/i18n/i18n'
import { BrowserMock } from './builder/browser-mock'
import { BASE_DURATION_MS, DEFAULT_CONFIG, type BuilderConfig } from './builder/config'
import { DesignPanel } from './builder/design-panel'
import { MotionPanel } from './builder/motion-panel'

export function HeroStage() {
  const title = useI18n().t.builder.title // `t` below is the timeline progress
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const inView = useInView(ref, { once: false })
  const [config, setConfig] = useState<BuilderConfig>(DEFAULT_CONFIG)
  const durationMs = BASE_DURATION_MS / config.speed
  const { t, playing, toggle, scrub } = useTimeline({ autoplay: !reduced, visible: inView, durationMs })
  useScrollProgress(ref, { start: 1, end: 0.25 })

  const update = (patch: Partial<BuilderConfig>) => setConfig(current => ({ ...current, ...patch }))

  return (
    <section ref={ref} className="relative mt-20" aria-labelledby="builder-title">
      <h2 id="builder-title" className="mx-auto mb-8 w-fit rounded-full border border-line px-4 py-2 text-center font-mono text-xs tracking-[.08em] text-white uppercase">
        {title}
      </h2>

      <div className="grid gap-4 lg:grid-cols-[300px_minmax(0,1fr)_320px] lg:items-start lg:gap-0">
        <div className="stage-browser lg:col-start-2 lg:row-start-1 lg:-mx-8 lg:mt-10">
          <BrowserMock t={t} config={config} />
        </div>
        <div className="stage-satellite-left relative z-1 min-w-0 lg:col-start-1 lg:row-start-1 lg:mt-56">
          <DesignPanel config={config} onChange={update} />
        </div>
        <div className="stage-satellite-right relative z-1 min-w-0 lg:col-start-3 lg:row-start-1">
          <MotionPanel
            t={t}
            playing={playing}
            config={config}
            durationMs={durationMs}
            onToggle={toggle}
            onScrub={scrub}
            onChange={update}
            onReset={() => setConfig(DEFAULT_CONFIG)}
          />
        </div>
      </div>
    </section>
  )
}
