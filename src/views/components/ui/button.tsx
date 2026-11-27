import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router'
import { cn } from '@/app/lib/cn'
import { ArrowBadge } from './arrow-icon'

interface ButtonProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to?: string
  href?: string
  variant?: 'primary' | 'dark' | 'outline'
  arrow?: boolean
  external?: boolean
  children: ReactNode
}

const VARIANTS = {
  primary: { button: 'bg-yellow text-ink hover:bg-yellow-soft', badge: 'bg-ink text-yellow' },
  dark: { button: 'bg-ink text-white hover:bg-graphite', badge: 'bg-yellow text-ink' },
  outline: { button: 'border border-current/20 hover:border-current/60', badge: 'bg-current/10' },
}

export function Button({ to, href, variant = 'primary', arrow, external, className, children, ...rest }: ButtonProps) {
  const classes = cn(
    'group inline-flex min-h-12 items-center justify-center gap-3 rounded-full text-[15px] font-medium whitespace-nowrap transition-colors duration-300',
    arrow ? 'py-1 pr-1 pl-6' : 'px-6',
    VARIANTS[variant].button,
    className,
  )
  const content = (
    <>
      {children}
      {arrow && <ArrowBadge className={VARIANTS[variant].badge} />}
    </>
  )
  if (to) return <Link to={to} className={classes} {...rest}>{content}</Link>
  return (
    <a href={href} className={classes} {...(external ? { target: '_blank', rel: 'noopener' } : {})} {...rest}>
      {content}
    </a>
  )
}
