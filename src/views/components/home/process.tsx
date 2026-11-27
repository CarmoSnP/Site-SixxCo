import { useEffect, useRef, type CSSProperties, type RefObject } from 'react'
import { useScrollProgress } from '@/app/hooks/use-scroll-progress'
import { NumberBadge } from '@/views/components/ui/number-badge'

const STEPS = [
  { title: 'Briefing', text: 'Entendemos seu negócio, seu público e o que o projeto precisa entregar.', time: '00:01', note: 'ouvir primeiro!' },
  { title: 'Conceito', text: 'Definimos a direção visual e apresentamos a proposta antes de produzir.', time: '00:02', note: 'a ideia certa' },
  { title: 'Produção', text: 'Criamos e refinamos com você, com rodadas de ajuste combinadas.', time: '00:03', note: 'mão na massa' },
  { title: 'Entrega', text: 'Arquivos finais, site no ar e suporte para os próximos passos.', time: '00:04', note: 'no ar!' },
]

const WRITE = 'clamp(0, calc((var(--focus, 0) - .55) / .35), 1)'

const draw = (delay: number) => ({
  strokeDasharray: 1,
  strokeDashoffset: `calc(1 - clamp(0, calc((var(--focus, 0) - ${0.7 + delay}) / .25), 1))`,
}) as CSSProperties

function Graffiti({ note }: { note: string }) {
  return (
    <div className="pointer-events-none absolute -top-7 right-6 -rotate-6" aria-hidden="true">
      <p
        className="-mx-[.6em] px-[.6em] font-hand text-[clamp(20px,2.2vw,32px)] leading-[1.6] whitespace-nowrap text-white [text-shadow:0_4px_20px_rgba(0,0,0,.7)]"
        style={{ clipPath: `inset(-30% calc((1 - ${WRITE}) * 100%) -30% 0)` } as CSSProperties}
      >
        {note}
      </p>
      <svg className="absolute -bottom-1 left-0 h-3 w-full overflow-visible" viewBox="0 0 200 12" preserveAspectRatio="none" fill="none">
        <path d="M2 8 C 60 2, 130 12, 198 4" pathLength={1} stroke="var(--color-yellow)" strokeWidth="4" strokeLinecap="round" style={draw(0)} />
      </svg>
      <svg className="absolute -top-3 -left-7 size-5 overflow-visible" viewBox="0 0 20 20" fill="none">
        <path d="M10 2v16M2 10h16" pathLength={1} stroke="#fff" strokeWidth="2.6" strokeLinecap="round" style={draw(0.1)} />
      </svg>
    </div>
  )
}

function useCenterFocus(listRef: RefObject<HTMLOListElement | null>) {
  useEffect(() => {
    const list = listRef.current
    if (!list) return
    let frame = 0
    const update = () => {
      frame = 0
      const center = innerWidth / 2
      for (const item of list.children as HTMLCollectionOf<HTMLElement>) {
        const rect = item.getBoundingClientRect()
        const distance = Math.abs(rect.left + rect.width / 2 - center)
        item.style.setProperty('--focus', Math.max(0, 1 - distance / rect.width).toFixed(3))
      }
    }
    const schedule = () => { frame ||= requestAnimationFrame(update) }
    update()
    addEventListener('scroll', schedule, { passive: true })
    addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', schedule)
      removeEventListener('resize', schedule)
    }
  }, [listRef])
}

export function Process() {
  const ref = useRef<HTMLElement>(null)
  const listRef = useRef<HTMLOListElement>(null)
  useScrollProgress(ref, { pinned: true })
  useCenterFocus(listRef)

  return (
    <section ref={ref} className="bg-night md:motion-safe:h-[320vh]" aria-labelledby="processo-title">
      <div className="flex flex-col justify-center py-[clamp(96px,12vw,176px)] md:motion-safe:sticky md:motion-safe:top-0 md:motion-safe:h-svh md:motion-safe:overflow-hidden md:motion-safe:pt-24 md:motion-safe:pb-4">
        <div className="page mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="eyebrow mb-6 text-ash"><NumberBadge label="04" />Processo</span>
            <h2 id="processo-title" className="heading heading-lg md:motion-safe:text-[clamp(56px,6.5vw,104px)]">Do briefing<br />ao play.</h2>
          </div>
          <p className="max-w-sm text-ash">Cada projeto segue a mesma timeline. Você sabe em que etapa estamos e o que vem a seguir.</p>
        </div>

        <ol
          ref={listRef}
          className="page grid gap-x-4 gap-y-14 pt-6 sm:grid-cols-2 md:motion-safe:m-0 md:motion-safe:flex md:motion-safe:w-max md:motion-safe:gap-6 md:motion-safe:px-[calc(50vw-min(260px,34vw))] md:motion-safe:py-8 md:motion-safe:process-track"
        >
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className="relative flex min-h-72 flex-col justify-between rounded-(--radius-tile) border border-white/8 bg-white/[.035] p-8 md:motion-safe:min-h-80 md:motion-safe:w-[min(520px,68vw)] md:motion-safe:process-card"
            >
              <Graffiti note={step.note} />
              <div className="flex items-center justify-between font-mono text-xs text-ash">
                <span>Etapa 0{i + 1}</span>
                <span className="text-yellow">{step.time}</span>
              </div>
              <div>
                <h3 className="heading mb-3 text-[clamp(48px,5.5vw,84px)]">{step.title}</h3>
                <p className="max-w-sm text-ash">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="page relative mt-6 hidden h-10 md:motion-safe:block" aria-hidden="true">
          <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-white/8" />
          {STEPS.map((step, i) => (
            <span
              key={step.time}
              className="absolute top-1/2 size-3 -translate-1/2 rotate-45 rounded-[3px] bg-white/25"
              style={{ left: `${(i / (STEPS.length - 1)) * 100}%` }}
            />
          ))}
          <span className="process-playhead absolute inset-y-0 w-0.5 -translate-x-1/2 rounded bg-yellow">
            <span className="absolute -top-1 left-1/2 size-3 -translate-x-1/2 rounded-[4px] bg-yellow" />
          </span>
        </div>
      </div>
    </section>
  )
}
