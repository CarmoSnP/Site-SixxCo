import { useEffect, useState, type RefObject } from 'react'

interface Options extends IntersectionObserverInit {
  once?: boolean
}

export function useInView(ref: RefObject<Element | null>, { once = true, threshold, rootMargin, root }: Options = {}) {
  const [inView, setInView] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    const element = ref.current
    if (!element || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting)
      if (entry.isIntersecting && once) observer.disconnect()
    }, { threshold, rootMargin, root })
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, once, threshold, rootMargin, root])

  return inView
}
