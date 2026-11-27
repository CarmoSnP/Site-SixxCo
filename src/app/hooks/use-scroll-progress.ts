import { useEffect, type RefObject } from 'react'

interface Options {
  start?: number
  end?: number
  pinned?: boolean
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value))

export function scrollProgress(rect: { top: number, height: number }, viewport: number, { start = 1, end = 0.2, pinned = false }: Options) {
  if (pinned) return clamp01(-rect.top / Math.max(1, rect.height - viewport))
  return clamp01((start * viewport - rect.top) / ((start - end) * viewport))
}

export function useScrollProgress(ref: RefObject<HTMLElement | null>, options: Options = {}) {
  const { start, end, pinned } = options

  useEffect(() => {
    const element = ref.current
    if (!element) return
    let frame = 0
    const update = () => {
      frame = 0
      const p = scrollProgress(element.getBoundingClientRect(), innerHeight, { start, end, pinned })
      element.style.setProperty('--p', p.toFixed(4))
    }
    const schedule = () => { frame ||= requestAnimationFrame(update) }
    update()
    addEventListener('scroll', schedule, { passive: true })
    addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', schedule)
      removeEventListener('resize', schedule)
    }
  }, [ref, start, end, pinned])
}
