import { useEffect, useRef, useState } from 'react'
import { useInView } from '@/app/hooks/use-in-view'
import { useReducedMotion } from '@/app/hooks/use-reduced-motion'
import type { LogoScene } from '@/app/lib/logo-scene'
import { cn } from '@/app/lib/cn'

const LOAD_MARGIN = { rootMargin: '400px 0px' }

export function LogoMotion({ className }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [scene, setScene] = useState<LogoScene | null>(null)
  const near = useInView(wrapRef, LOAD_MARGIN)
  const visible = useInView(wrapRef, { once: false })
  const reduced = useReducedMotion()

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!near || !wrap || !canvas) return
    let cancelled = false
    let created: LogoScene | undefined
    let observer: ResizeObserver | undefined

    import('@/app/lib/logo-scene')
      .then(({ createLogoScene }) => createLogoScene(canvas, '/assets/img/mark-dark.webp', { animate: !reduced }))
      .then(result => {
        created = result
        if (cancelled) return result.dispose()
        observer = new ResizeObserver(([entry]) => result.resize(entry.contentRect.width, entry.contentRect.height))
        observer.observe(wrap)
        setScene(result)
      })
      .catch(() => {})

    return () => {
      cancelled = true
      observer?.disconnect()
      created?.dispose()
      setScene(null)
    }
  }, [near, reduced])

  useEffect(() => {
    if (!scene) return
    if (visible) scene.start()
    else scene.stop()
  }, [scene, visible])

  return (
    <div ref={wrapRef} className={cn('relative overflow-hidden bg-black', className)} aria-hidden="true">
      <img
        className={cn('absolute inset-0 m-auto w-2/5 transition-opacity duration-700', scene && 'opacity-0')}
        src="/assets/img/mark.webp"
        alt=""
        width={1000}
        height={871}
        loading="lazy"
      />
      <canvas ref={canvasRef} className={cn('absolute inset-0 size-full opacity-0 transition-opacity duration-700', scene && 'opacity-100')} />
    </div>
  )
}
