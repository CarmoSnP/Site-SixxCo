import type { ReactNode } from 'react'
import { cn } from '@/app/lib/cn'
import { NumberBadge } from './number-badge'
import { Reveal } from './reveal'

interface SectionHeadProps {
  index: string
  eyebrow: string
  title: ReactNode
  titleId?: string
  aside?: ReactNode
  tone?: 'dark' | 'light'
}

export function SectionHead({ index, eyebrow, title, titleId, aside, tone = 'dark' }: SectionHeadProps) {
  return (
    <Reveal as="header" className="mb-12 flex flex-col items-start gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
      <div className="max-w-4xl">
        <span className={cn('eyebrow mb-6', tone === 'dark' ? 'text-ash' : 'text-stone')}>
          <NumberBadge label={index} />
          {eyebrow}
        </span>
        <h2 id={titleId} className="heading heading-lg">{title}</h2>
      </div>
      {aside}
    </Reveal>
  )
}
