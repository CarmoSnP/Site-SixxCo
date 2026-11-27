import { useSyncExternalStore } from 'react'

export function useScrolled(offset = 24) {
  return useSyncExternalStore(
    onChange => {
      addEventListener('scroll', onChange, { passive: true })
      return () => removeEventListener('scroll', onChange)
    },
    () => scrollY > offset,
    () => false,
  )
}
