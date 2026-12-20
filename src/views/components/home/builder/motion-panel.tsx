import { useI18n } from '@/app/i18n/i18n'
import { cn } from '@/app/lib/cn'
import { TRACKS, type BuilderConfig } from './config'
import { Slider } from './slider'

const pct = (value: number) => `${value * 100}%`

interface MotionPanelProps {
  t: number
  playing: boolean
  config: BuilderConfig
  durationMs: number
  onToggle: () => void
  onScrub: (value: number) => void
  onChange: (patch: Partial<BuilderConfig>) => void
  onReset: () => void
}

export function MotionPanel({ t, playing, config, durationMs, onToggle, onScrub, onChange, onReset }: MotionPanelProps) {
  const text = useI18n().t.builder.motion
  const seconds = (t * durationMs) / 1000

  return (
    <div className="flex flex-col gap-4 rounded-(--radius-tile) bg-ink p-5 shadow-[0_40px_80px_-30px_rgba(0,0,0,.7)] ring-1 ring-line">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] tracking-[.08em] text-ash uppercase">{text.heading}</span>
        <span className="flex items-center gap-2">
          <span className="font-mono text-[11px] text-yellow tabular-nums">00:{seconds.toFixed(1).padStart(4, '0')}</span>
          <button
            type="button"
            onClick={onToggle}
            aria-label={playing ? text.pause : text.play}
            className="grid size-9 place-items-center rounded-full bg-yellow text-ink transition-transform duration-300 ease-spring hover:scale-110"
          >
            {playing
              ? <svg className="size-3 fill-current" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" /></svg>
              : <svg className="size-3 fill-current" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 1.5v9l8-4.5z" /></svg>}
          </button>
        </span>
      </div>

      <div className="relative grid gap-2.5 rounded-(--radius-media) bg-white/4 p-4 has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-yellow">
        {TRACKS.map(track => {
          const active = t >= track.from && t <= track.to
          return (
            <div key={track.id} className="grid grid-cols-[48px_1fr] items-center gap-2">
              <span className={cn('text-[11px] transition-colors duration-200', active ? 'text-white' : 'text-ash')}>{text.tracks[track.id]}</span>
              <span className="relative h-5 rounded-md bg-white/5">
                <span
                  className={cn('absolute inset-y-0 rounded-md transition-colors duration-200', active ? 'bg-yellow/35' : 'bg-yellow/15')}
                  style={{ left: pct(track.from), right: pct(1 - track.to) }}
                />
                {track.keys.map(k => (
                  <span
                    key={k}
                    className={cn('absolute top-1/2 size-2 -translate-1/2 rotate-45 rounded-[2px] transition-colors duration-200', t >= k ? 'bg-yellow' : 'bg-white/40')}
                    style={{ left: pct(k) }}
                  />
                ))}
              </span>
            </div>
          )
        })}
        <div className="absolute inset-y-2.5 right-4 left-[72px]">
          <span className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 rounded bg-white" style={{ left: pct(t) }}>
            <span className="absolute -top-1 left-1/2 size-2.5 -translate-x-1/2 rounded-[3px] bg-white" />
          </span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.001}
            value={t}
            onChange={e => onScrub(Number(e.target.value))}
            aria-label={text.timeline}
            aria-valuetext={text.seconds(seconds.toFixed(1))}
            className="absolute inset-0 size-full cursor-ew-resize opacity-0"
          />
        </div>
      </div>

      <div className="grid gap-3 text-white sm:max-lg:grid-cols-2">
        <Slider label={text.logoSize} value={config.logoSize} min={25} max={90} display={`${config.logoSize}%`} onChange={logoSize => onChange({ logoSize })} />
        <Slider label={text.titleSize} value={config.titleScale} min={0.6} max={1.4} step={0.05} display={`${Math.round(config.titleScale * 100)}%`} onChange={titleScale => onChange({ titleScale })} />
        <Slider label={text.radius} value={config.radius} min={0} max={44} display={`${config.radius}px`} onChange={radius => onChange({ radius })} />
        <Slider label={text.speed} value={config.speed} min={0.5} max={2} step={0.25} display={`${config.speed}×`} onChange={speed => onChange({ speed })} />
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-line pt-4">
        <span className="text-[11px] text-ash">{text.hint}</span>
        <button type="button" onClick={onReset} className="min-h-9 flex-none rounded-full border border-line px-4 text-xs text-white transition-colors hover:border-white/40">
          {text.reset}
        </button>
      </div>
    </div>
  )
}
