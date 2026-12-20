import { useEffect, useState } from 'react'
import { useReducedMotion } from '@/app/hooks/use-reduced-motion'

const INTERVAL_MS = 2200

export function RotatingWord({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    const timer = setInterval(() => setIndex(i => (i + 1) % words.length), INTERVAL_MS)
    return () => clearInterval(timer)
  }, [reduced, words.length])

  return (
    <span className="relative inline-grid -rotate-3 place-items-center rounded-[.14em] bg-yellow px-[.16em] py-[.14em] align-middle text-ink [&>span]:[text-box:trim-both_cap_alphabetic] transition-transform duration-500 ease-spring hover:rotate-0">
      {words.map((word, i) => (
        <span
          key={word}
          className={i === index ? 'col-start-1 row-start-1 animate-word-in' : 'invisible col-start-1 row-start-1'}
        >
          {word}
        </span>
      ))}
    </span>
  )
}
