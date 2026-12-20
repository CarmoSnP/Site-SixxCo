import { useState } from 'react'
import { useI18n } from '@/app/i18n/i18n'
import { contrastRatio, hexToRgb, isHex, rgbToHex, type Rgb } from '@/app/lib/color'
import { cn } from '@/app/lib/cn'
import { COLOR_ROLES, PRESETS, type BuilderConfig, type ColorRole } from './config'
import { Slider } from './slider'

const CHANNELS = ['R', 'G', 'B'] as const

interface DesignPanelProps {
  config: BuilderConfig
  onChange: (patch: Partial<BuilderConfig>) => void
}

export function DesignPanel({ config, onChange }: DesignPanelProps) {
  const { t } = useI18n()
  const text = t.builder.design
  const [role, setRole] = useState<ColorRole>('accent')
  const color = config.colors[role]
  const [hexDraft, setHexDraft] = useState<string | null>(null)
  const rgb = hexToRgb(color)
  const ratio = contrastRatio(config.colors.fg, config.colors.bg)

  const setColor = (value: string) => onChange({ colors: { ...config.colors, [role]: value.toLowerCase() } })
  const setChannel = (index: number, value: number) => {
    const next = [...rgb] as Rgb
    next[index] = value
    setColor(rgbToHex(next))
  }
  const channelTrack = (index: number) => {
    const from = [...rgb] as Rgb
    const to = [...rgb] as Rgb
    from[index] = 0
    to[index] = 255
    return `linear-gradient(90deg, rgb(${from.join(',')}), rgb(${to.join(',')}))`
  }

  return (
    <div className="flex min-w-0 flex-col gap-4 rounded-(--radius-tile) bg-white p-5 text-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,.7)]">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] tracking-[.08em] text-stone uppercase">{text.heading}</span>
        <span className={cn('rounded-full px-2.5 py-1 font-mono text-[10px] whitespace-nowrap', ratio >= 4.5 ? 'bg-mist text-stone' : 'bg-[#ffe1dc] text-[#b3261e]')}>
          {ratio >= 4.5 ? text.goodContrast : text.lowContrast} · {ratio.toFixed(1)}:1
        </span>
      </div>

      <label className="grid gap-1.5 text-xs">
        {text.brandName}
        <input
          type="text"
          value={config.name}
          placeholder={t.builder.mock.defaultName}
          maxLength={22}
          onChange={e => onChange({ name: e.target.value })}
          className="min-h-11 w-full min-w-0 rounded-xl border border-line-dark bg-mist px-4 text-base outline-none placeholder:text-ink/45 focus:border-ink"
        />
      </label>

      <div className="flex items-center justify-between gap-2">
        <span className="text-xs">{text.palettes}</span>
        <div className="flex gap-1.5">
          {PRESETS.map((colors, i) => (
            <button
              key={i}
              type="button"
              title={text.presetNames[i]}
              aria-label={text.palette(text.presetNames[i])}
              onClick={() => onChange({ colors })}
              className="grid size-9 grid-cols-2 overflow-hidden rounded-full border border-line-dark transition-transform duration-300 ease-spring hover:scale-110"
            >
              <span style={{ background: colors.bg }} />
              <span className="grid grid-rows-2">
                <span style={{ background: colors.accent }} />
                <span style={{ background: colors.fg }} />
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-2.5 rounded-(--radius-media) bg-mist p-3.5">
        <div className="grid grid-cols-3 gap-1 rounded-full bg-white p-1" role="group" aria-label={text.whichColor}>
          {COLOR_ROLES.map(r => (
            <button
              key={r}
              type="button"
              aria-pressed={r === role}
              onClick={() => { setRole(r); setHexDraft(null) }}
              className="flex min-h-9 min-w-0 items-center justify-center gap-1.5 rounded-full text-xs transition-colors aria-pressed:bg-ink aria-pressed:text-white"
            >
              <span className="size-3 rounded-full border border-line-dark" style={{ background: config.colors[r] }} />
              {text.roles[r]}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <label className="relative size-12 flex-none cursor-pointer overflow-hidden rounded-xl border border-line-dark" style={{ background: color }}>
            <span className="sr-only">{text.openPicker}</span>
            <input type="color" value={color} onChange={e => setColor(e.target.value)} className="absolute inset-0 size-full cursor-pointer opacity-0" />
          </label>
          <label className="grid min-w-0 flex-1 gap-1 text-xs">
            <span className="sr-only">{text.hexCode}</span>
            <input
              type="text"
              value={hexDraft ?? color}
              onChange={e => {
                const value = e.target.value.startsWith('#') ? e.target.value : `#${e.target.value}`
                setHexDraft(value)
                if (isHex(value)) setColor(value)
              }}
              onBlur={() => setHexDraft(null)}
              maxLength={7}
              spellCheck={false}
              className="min-h-11 w-full min-w-0 rounded-xl border border-line-dark bg-white px-4 font-mono text-sm uppercase outline-none focus:border-ink"
            />
          </label>
        </div>

        {CHANNELS.map((channel, i) => (
          <Slider
            key={channel}
            label={channel}
            value={rgb[i]}
            min={0}
            max={255}
            display={String(rgb[i])}
            onChange={value => setChannel(i, value)}
            track={channelTrack(i)}
          />
        ))}
      </div>
    </div>
  )
}
