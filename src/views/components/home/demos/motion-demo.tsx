import { useState } from 'react'
import { useI18n } from '@/app/i18n/i18n'

const EASINGS = [
  { id: 'linear', points: [0, 0, 1, 1] },
  { id: 'easeOut', points: [0.22, 1, 0.36, 1] },
  { id: 'spring', points: [0.34, 1.56, 0.64, 1] },
] as const

export function MotionDemo() {
  const { t } = useI18n()
  const text = t.services.motionDemo
  const [easing, setEasing] = useState<typeof EASINGS[number]>(EASINGS[1])
  const [atEnd, setAtEnd] = useState(false)
  const [x1, y1, x2, y2] = easing.points
  const curve = `M0,100 C${x1 * 100},${100 - y1 * 100} ${x2 * 100},${100 - y2 * 100} 100,0`

  return (
    <div className="flex h-full flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-full bg-ink p-1" role="group" aria-label={text.curve}>
          {EASINGS.map(e => (
            <button
              key={e.id}
              type="button"
              aria-pressed={e.id === easing.id}
              onClick={() => setEasing(e)}
              className="min-h-10 rounded-full px-4 text-sm text-ash transition-colors duration-300 hover:text-white aria-pressed:bg-yellow aria-pressed:text-ink"
            >
              {text.easings[e.id]}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setAtEnd(v => !v)}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm text-white transition-colors duration-300 hover:bg-graphite"
        >
          <svg className="size-3 fill-yellow" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1.5v9l8-4.5z" /></svg>
          {text.play}
        </button>
      </div>

      <div className="grid flex-1 gap-5 sm:grid-cols-[180px_1fr]">
        <div className="rounded-(--radius-media) bg-white p-5">
          <span className="mb-3 block font-mono text-[10px] tracking-[.08em] text-stone uppercase">cubic-bezier({easing.points.join(', ')})</span>
          <svg className="w-full" viewBox="-8 -40 116 150" aria-hidden="true">
            <rect width="100" height="100" fill="none" stroke="var(--color-line-dark)" />
            <line x1="0" y1="100" x2={x1 * 100} y2={100 - y1 * 100} stroke="var(--color-ash)" strokeDasharray="2 2" />
            <line x1="100" y1="0" x2={x2 * 100} y2={100 - y2 * 100} stroke="var(--color-ash)" strokeDasharray="2 2" />
            <path d={curve} fill="none" stroke="var(--color-ink)" strokeWidth="3" strokeLinecap="round" className="transition-[d] duration-500" />
            <circle cx={x1 * 100} cy={100 - y1 * 100} r="4" fill="var(--color-yellow)" stroke="var(--color-ink)" strokeWidth="1.5" />
            <circle cx={x2 * 100} cy={100 - y2 * 100} r="4" fill="var(--color-yellow)" stroke="var(--color-ink)" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="relative min-h-48 overflow-hidden rounded-(--radius-media) bg-ink">
          <span className="absolute inset-x-6 top-1/2 h-px bg-line" />
          <div className="absolute inset-x-6 inset-y-0">
            <span
              className="absolute top-1/2 grid size-20 -translate-y-1/2 place-items-center rounded-3xl bg-yellow transition-[left] duration-[1200ms]"
              style={{
                left: atEnd ? 'calc(100% - 80px)' : '0px',
                transitionTimingFunction: `cubic-bezier(${easing.points.join(',')})`,
              }}
            >
              <img className="w-10" src="/assets/img/mark-dark.webp" alt="" width={1000} height={871} />
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
