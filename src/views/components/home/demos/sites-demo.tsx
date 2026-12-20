import { useState } from 'react'
import { useI18n } from '@/app/i18n/i18n'
import { cn } from '@/app/lib/cn'

const DEVICES = [
  { id: 'desktop', width: '100%' },
  { id: 'tablet', width: '66%' },
  { id: 'mobile', width: '38%' },
] as const

export function SitesDemo() {
  const { t } = useI18n()
  const text = t.services.sitesDemo
  const [device, setDevice] = useState<typeof DEVICES[number]>(DEVICES[0])

  return (
    <div className="flex h-full flex-col gap-5">
      <div className="inline-flex self-start rounded-full bg-ink p-1" role="group" aria-label={text.label}>
        {DEVICES.map(d => (
          <button
            key={d.id}
            type="button"
            aria-pressed={d.id === device.id}
            onClick={() => setDevice(d)}
            className="min-h-10 rounded-full px-4 text-sm text-ash transition-colors duration-300 hover:text-white aria-pressed:bg-yellow aria-pressed:text-ink"
          >
            {text.devices[d.id]}
          </button>
        ))}
      </div>

      <div className="grid flex-1 place-items-center rounded-(--radius-media) bg-ink/5 p-4">
        <div
          className="@container h-[340px] min-w-[200px] overflow-hidden rounded-[18px] border border-line-dark bg-white transition-[width] duration-700 ease-brand"
          style={{ width: device.width }}
        >
          <div className="flex items-center justify-between border-b border-line-dark px-4 py-3">
            <span className="size-5 rounded-md bg-ink" />
            <span className="hidden gap-2 @md:flex">
              {[0, 1, 2].map(i => <span key={i} className="h-2 w-10 rounded-full bg-ink/15" />)}
            </span>
            <span className="grid gap-1 @md:hidden">
              <span className="h-0.5 w-4 rounded bg-ink" />
              <span className="h-0.5 w-4 rounded bg-ink" />
            </span>
          </div>
          <div className="grid gap-4 p-4 @lg:grid-cols-2 @lg:items-center">
            <div className="grid gap-2">
              <span className="heading text-3xl text-ink @lg:text-5xl">{text.mockTitle[0]}<br />{text.mockTitle[1]}</span>
              <span className="h-2 w-4/5 rounded-full bg-ink/10" />
              <span className="mt-1 h-8 w-24 rounded-full bg-yellow" />
            </div>
            <span className="h-24 rounded-xl bg-ink @lg:h-32" />
          </div>
          <div className="grid grid-cols-1 gap-3 px-4 @sm:grid-cols-2 @lg:grid-cols-3">
            {[0, 1, 2].map(i => <span key={i} className={cn('h-14 rounded-xl bg-ink/8', i === 2 && '@sm:max-@lg:hidden')} />)}
          </div>
        </div>
      </div>
    </div>
  )
}
