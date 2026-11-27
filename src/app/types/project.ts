export type ProjectCategory = 'sites' | 'motion' | 'design'

export interface Project {
  id: string
  title: string
  client: string
  category: ProjectCategory
  year: number
  summary: string
  tags?: string[]
  cover?: string
  coverHiRes?: string
  video?: string
  url?: string
  liveUrl?: string
  features?: { title: string, text: string }[]
  palette?: string[]
  graphics?: { summary: string, cover: string, palette?: string[] }
  featured?: boolean
}
