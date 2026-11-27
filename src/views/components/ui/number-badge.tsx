import { cn } from '@/app/lib/cn'

interface NumberBadgeProps {
  label: string
  className?: string
}

export function NumberBadge({ label, className }: NumberBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex h-7 min-w-11 flex-none items-center justify-center rounded-full bg-yellow px-3 text-ink',
        'font-mono text-xs leading-none font-medium tracking-normal tabular-nums',
        'shadow-[inset_0_0_0_1px_rgba(28,28,28,.08)]',
        className,
      )}
    >
      <span className="[text-box:trim-both_cap_alphabetic]">{label}</span>
    </span>
  )
}
