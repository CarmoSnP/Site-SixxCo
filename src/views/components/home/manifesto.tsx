import { useRef, type CSSProperties } from 'react'
import { useScrollProgress } from '@/app/hooks/use-scroll-progress'
import { NumberBadge } from '@/views/components/ui/number-badge'

const LINES = ['Ideias que', 'viram marcas', 'que ninguém', 'esquece.']

const FOCUS = 'clamp(0, calc((var(--p) - .15) / .35), 1)'
const WRITE = 'clamp(0, calc((var(--p) - .3) / .45), 1)'

const draw = (delay: number) => ({
  strokeDasharray: 1,
  strokeDashoffset: `calc(1 - clamp(0, calc((var(--p) - ${0.35 + delay}) / .25), 1))`,
}) as CSSProperties

export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, { start: 0.7, end: 0 })

  return (
    <section className="relative overflow-hidden bg-ink py-[clamp(96px,12vw,176px)]" aria-labelledby="manifesto-title">
      <div className="page">
        <span className="eyebrow mb-12 text-ash">
          <NumberBadge label="01" />
          Propósito
        </span>

        <div ref={ref} className="relative grid place-items-center">
          <h2
            id="manifesto-title"
            className="heading text-center text-[clamp(72px,13vw,210px)] text-yellow [text-shadow:0_0_40px_rgba(244,248,84,.35)]"
            style={{ filter: `blur(calc(${FOCUS} * .038em))`, opacity: `calc(1 - ${FOCUS} * .25)` } as CSSProperties}
          >
            {LINES.map(line => <span key={line} className="block">{line}</span>)}
          </h2>

          <div className="pointer-events-none absolute inset-0 grid place-items-center">
            <div className="relative -rotate-6">
              <p
                className="-mx-[.6em] px-[.6em] font-hand text-[clamp(22px,3.4vw,52px)] leading-[1.5] text-white [text-shadow:0_4px_24px_rgba(0,0,0,.6)]"
                style={{ clipPath: `inset(-20% calc((1 - ${WRITE}) * 100%) -20% 0)` } as CSSProperties}
              >
                Sixx Co.<br />
                <span className="ml-[1.5em]">sites, design <span className="relative">&amp; motion</span></span>
              </p>

              <svg className="absolute -bottom-[14%] left-[30%] h-[22%] w-[68%] overflow-visible" viewBox="0 0 300 30" fill="none" aria-hidden="true">
                <path d="M4 18 C 70 8, 150 26, 296 10" pathLength={1} stroke="var(--color-yellow)" strokeWidth="5" strokeLinecap="round" style={draw(0.2)} />
                <path d="M30 26 C 110 18, 200 24, 270 18" pathLength={1} stroke="var(--color-yellow)" strokeWidth="3" strokeLinecap="round" style={draw(0.28)} />
              </svg>
            </div>

            <svg className="absolute top-[18%] left-[16%] size-[clamp(18px,2.4vw,34px)] overflow-visible" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M10 1v18M1 10h18" pathLength={1} stroke="#fff" strokeWidth="2.6" strokeLinecap="round" style={draw(0.05)} />
            </svg>
            <svg className="absolute bottom-[26%] left-[46%] size-[clamp(16px,2vw,28px)] overflow-visible" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M2 2l16 16M18 2L2 18" pathLength={1} stroke="#fff" strokeWidth="2.6" strokeLinecap="round" style={draw(0.12)} />
            </svg>
            <svg className="absolute top-[14%] right-[18%] h-[clamp(20px,2.6vw,36px)] w-[clamp(28px,3.6vw,50px)] overflow-visible" viewBox="0 0 30 20" fill="none" aria-hidden="true">
              <path d="M4 18 L12 4 M10 18 L18 6 M16 18 L26 2" pathLength={1} stroke="#fff" strokeWidth="2" strokeLinecap="round" style={draw(0.18)} />
            </svg>
            <svg className="absolute top-[23%] left-[29%] h-[clamp(10px,1.2vw,16px)] w-[24%] overflow-visible" viewBox="0 0 120 10" fill="none" aria-hidden="true">
              <path d="M2 6 C 40 2, 80 9, 118 4" pathLength={1} stroke="#fff" strokeWidth="2.4" strokeLinecap="round" style={draw(0)} />
            </svg>
          </div>
        </div>

        <div className="mt-20 grid items-end gap-10 md:grid-cols-[auto_1fr]">
          <img className="w-24" src="/assets/img/mark.webp" alt="" width={1000} height={871} loading="lazy" />
          <p className="max-w-lg text-lg leading-relaxed text-ash md:justify-self-end">
            A Sixx Co. une site, identidade e movimento num mesmo olhar. Assim sua marca fala a mesma língua em todo lugar onde aparece.
          </p>
        </div>
      </div>
    </section>
  )
}
