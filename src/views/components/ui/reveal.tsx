import { useRef, type ComponentPropsWithoutRef, type ElementType } from 'react'
import { useInView } from '@/app/hooks/use-in-view'
import { cn } from '@/app/lib/cn'

type RevealProps<T extends ElementType> = {
  as?: T
  delay?: 1 | 2 | 3
} & Omit<ComponentPropsWithoutRef<T>, 'as'>

const IO_OPTIONS = { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }

export function Reveal<T extends ElementType = 'div'>({ as, delay, className, ...rest }: RevealProps<T>) {
  const Tag: ElementType = as ?? 'div'
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, IO_OPTIONS)
  return <Tag ref={ref} data-reveal="" data-delay={delay} className={cn(inView && 'is-in', className)} {...rest} />
}
