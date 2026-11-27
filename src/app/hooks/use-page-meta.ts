import { useEffect } from 'react'

interface PageMeta {
  title: string
  description: string
}

const setMeta = (selector: string, content: string) => document.querySelector(selector)?.setAttribute('content', content)

export function usePageMeta({ title, description }: PageMeta) {
  useEffect(() => {
    document.title = title
    setMeta('meta[name="description"]', description)
    setMeta('meta[property="og:title"]', title)
    setMeta('meta[property="og:description"]', description)
  }, [title, description])
}
