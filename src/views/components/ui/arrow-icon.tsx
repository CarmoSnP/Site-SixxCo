import { cn } from '@/app/lib/cn'

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg className={cn('size-4', className)} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
    </svg>
  )
}

export function ArrowBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'grid size-10 flex-none place-items-center rounded-full transition-transform duration-500 ease-brand group-hover:rotate-45',
        className,
      )}
    >
      <ArrowIcon />
    </span>
  )
}
