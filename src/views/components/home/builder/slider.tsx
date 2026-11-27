import { useId, type CSSProperties } from 'react'
import { cn } from '@/app/lib/cn'

interface SliderProps {
  label: string
  value: number
  min: number
  max: number
  step?: number
  display: string
  onChange: (value: number) => void
  track?: string
  className?: string
}

export function Slider({ label, value, min, max, step = 1, display, onChange, track, className }: SliderProps) {
  const id = useId()
  const style = {
    '--val': `${((value - min) / (max - min)) * 100}%`,
    ...(track && { '--track': track }),
  } as CSSProperties

  return (
    <div className={cn('grid gap-1.5', className)}>
      <div className="flex items-center justify-between text-xs">
        <label htmlFor={id}>{label}</label>
        <span className="font-mono tabular-nums opacity-70">{display}</span>
      </div>
      <input
        id={id}
        type="range"
        className="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        style={style}
      />
    </div>
  )
}
