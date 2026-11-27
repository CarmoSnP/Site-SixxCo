import { useEffect, useRef, useState } from 'react'

const HOLD_MS = 1200

export function useTimeline({ autoplay, visible, durationMs }: { autoplay: boolean, visible: boolean, durationMs: number }) {
  const [t, setT] = useState(autoplay ? 0 : 1)
  const [playing, setPlaying] = useState(autoplay)
  const tRef = useRef(t)

  const update = (value: number) => {
    tRef.current = value
    setT(value)
  }

  useEffect(() => {
    if (!playing || !visible) return
    let frame = 0
    const start = performance.now() - tRef.current * durationMs
    const tick = (now: number) => {
      const elapsed = (now - start) % (durationMs + HOLD_MS)
      tRef.current = Math.min(1, elapsed / durationMs)
      setT(tRef.current)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [playing, visible, durationMs])

  const scrub = (value: number) => {
    setPlaying(false)
    update(value)
  }

  const toggle = () => {
    if (!playing && tRef.current >= 1) update(0)
    setPlaying(p => !p)
  }

  return { t, playing, toggle, scrub }
}
