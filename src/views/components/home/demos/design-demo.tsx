import { useState } from 'react'

const PALETTES = [
  { name: 'Ink', bg: '#1c1c1c', fg: '#f4f854', mark: '/assets/img/mark.webp' },
  { name: 'Yellow', bg: '#f4f854', fg: '#1c1c1c', mark: '/assets/img/mark-dark.webp' },
  { name: 'White', bg: '#ffffff', fg: '#1c1c1c', mark: '/assets/img/mark-dark.webp' },
  { name: 'Graphite', bg: '#262626', fg: '#ffffff', mark: '/assets/img/mark.webp' },
]

export function DesignDemo() {
  const [palette, setPalette] = useState(PALETTES[0])

  return (
    <div className="grid h-full gap-5 sm:grid-cols-[1fr_auto]">
      <div
        className="relative flex aspect-4/5 flex-col justify-between overflow-hidden rounded-(--radius-media) border border-line-dark p-6 transition-colors duration-700 ease-brand sm:aspect-auto sm:min-h-[400px]"
        style={{ background: palette.bg, color: palette.fg }}
      >
        <span className="font-mono text-xs tracking-[.08em] uppercase opacity-70">Peça · Post 1080×1350</span>
        <img className="w-2/5 self-center transition-transform duration-700 ease-spring" src={palette.mark} alt="" width={1000} height={871} key={palette.name} />
        <span className="heading text-[clamp(56px,7vw,96px)]">Sixx Co.</span>
      </div>

      <div className="flex flex-col gap-4">
        <span className="font-mono text-xs tracking-[.08em] text-stone uppercase">Paleta</span>
        <div className="flex gap-3 sm:flex-col" role="group" aria-label="Escolher cor de fundo">
          {PALETTES.map(p => (
            <button
              key={p.name}
              type="button"
              aria-pressed={p.name === palette.name}
              aria-label={p.name}
              onClick={() => setPalette(p)}
              className="size-12 rounded-2xl border border-line-dark transition-transform duration-300 ease-spring hover:scale-110 aria-pressed:ring-2 aria-pressed:ring-ink aria-pressed:ring-offset-2 aria-pressed:ring-offset-mist"
              style={{ background: p.bg }}
            />
          ))}
        </div>
        <div className="mt-auto rounded-2xl bg-white p-4 text-ink max-sm:hidden">
          <span className="heading block text-5xl">Aa</span>
          <span className="font-mono text-[10px] text-stone">Tungsten · Geist</span>
        </div>
      </div>
    </div>
  )
}
