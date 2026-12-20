import type { CSSProperties } from 'react'
import { useI18n } from '@/app/i18n/i18n'
import { readableOn } from '@/app/lib/color'
import { slugify, type BuilderConfig } from './config'

const MARK_MASK = 'url(/assets/img/mark.webp) center / contain no-repeat'

export function BrowserMock({ t, config }: { t: number, config: BuilderConfig }) {
  const mock = useI18n().t.builder.mock
  const name = config.name.trim() || mock.defaultName
  const { bg, accent, fg } = config.colors
  const soft = (amount: number) => `color-mix(in srgb, ${fg} ${amount}%, transparent)`
  const radius = `${config.radius}px`

  const style = {
    '--t': t,
    '--logo': 'clamp(0, calc((var(--t) - .06) / .4), 1)',
    '--title': 'clamp(0, calc((var(--t) - .28) / .24), 1)',
    '--cta': 'clamp(0, calc((var(--t) - .52) / .26), 1)',
    background: bg,
    color: fg,
  } as CSSProperties

  return (
    <div className="@container overflow-hidden rounded-(--radius-tile) border border-line shadow-[0_60px_120px_-40px_rgba(0,0,0,.8)] transition-colors duration-300" style={style} aria-hidden="true">
      <div className="flex items-center gap-2 border-b px-5 py-4" style={{ borderColor: soft(12) }}>
        {[0, 1, 2].map(i => <span key={i} className="size-3 rounded-full" style={{ background: soft(18) }} />)}
        <span className="mx-auto max-w-[60%] truncate rounded-full px-6 py-1.5 font-mono text-xs" style={{ background: soft(8) }}>
          {slugify(name) || slugify(mock.defaultName)}{mock.domain}
        </span>
      </div>

      <div className="grid gap-6 p-6 md:grid-cols-[1.1fr_1fr] md:p-10">
        <div className="flex min-w-0 flex-col justify-center gap-4">
          <span className="h-3 w-24 origin-left rounded-full" style={{ background: accent, opacity: 'var(--title)', scale: 'var(--title) 1' } as CSSProperties} />
          <span
            className="heading break-words"
            style={{
              fontSize: `calc(clamp(32px, 8.5cqw, 76px) * ${config.titleScale})`,
              opacity: 'var(--title)',
              translate: '0 calc((1 - var(--title)) * 32px)',
            } as CSSProperties}
          >
            {name}<br />{mock.onAir}
          </span>
          <span className="h-2.5 w-4/5 rounded-full" style={{ background: soft(14), opacity: 'var(--cta)' } as CSSProperties} />
          <span className="h-2.5 w-3/5 rounded-full" style={{ background: soft(14), opacity: 'var(--cta)' } as CSSProperties} />
          <span
            className="mt-2 grid h-11 w-36 origin-left place-items-center text-sm font-medium transition-[border-radius] duration-300"
            style={{ background: accent, color: readableOn(accent), borderRadius: radius, opacity: 'var(--cta)', scale: 'calc(.7 + var(--cta) * .3)' } as CSSProperties}
          >
            {mock.cta}
          </span>
        </div>

        <div className="relative grid aspect-4/3 place-items-center overflow-hidden transition-[border-radius] duration-300 max-md:hidden" style={{ background: soft(7), borderRadius: radius }}>
          <span
            className="aspect-[1000/871] max-h-[84%] transition-[width] duration-300"
            style={{
              width: `${config.logoSize}%`,
              background: accent,
              mask: MARK_MASK,
              WebkitMask: MARK_MASK,
              opacity: 'var(--logo)',
              scale: 'calc(.3 + var(--logo) * .7)',
              rotate: 'calc((1 - var(--logo)) * -120deg)',
            } as CSSProperties}
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 px-6 pb-8 md:px-10">
        {[0, 1, 2].map(i => {
          const card = `clamp(0, calc((var(--t) - ${0.6 + i * 0.1}) / .2), 1)`
          return (
            <span
              key={i}
              className="h-20 transition-[border-radius] duration-300"
              style={{ background: soft(7), borderRadius: radius, opacity: card, translate: `0 calc((1 - ${card}) * 28px)` } as CSSProperties}
            />
          )
        })}
      </div>
    </div>
  )
}
