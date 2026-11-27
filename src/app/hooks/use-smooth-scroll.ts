import Lenis from 'lenis'
import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router'
import { useReducedMotion } from './use-reduced-motion'

let active: Lenis | null = null

const INERTIA_GUARD_MS = 500

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

export function scrollToTop() {
  if (active) active.scrollTo(0, { duration: 1.2, easing: easeInOutCubic, lock: true, force: true })
  else window.scrollTo({ top: 0 })
}

export function useSmoothScroll() {
  const reduced = useReducedMotion()
  const { key, hash, pathname } = useLocation()
  const navigationType = useNavigationType()

  useEffect(() => {
    if (navigationType !== 'PUSH' || hash || pathname.startsWith('/projeto/')) return
    const lenis = active
    if (!lenis) return window.scrollTo(0, 0)
    lenis.scrollTo(0, { immediate: true, force: true })
    lenis.stop()
    const timer = setTimeout(() => lenis.start(), INERTIA_GUARD_MS)
    return () => {
      clearTimeout(timer)
      lenis.start()
    }
  }, [key, hash, pathname, navigationType])

  useEffect(() => {
    if (reduced) return
    const lenis = new Lenis({ autoRaf: true, anchors: { offset: -96 }, lerp: 0.1 })
    active = lenis
    return () => {
      active = null
      lenis.destroy()
    }
  }, [reduced])
}
