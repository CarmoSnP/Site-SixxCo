export type ProjectCategory = 'sites' | 'motion' | 'design'

// Text (summary, tags, features, graphics summary) lives in the i18n dictionaries under `projects[id]`.
export interface Project {
  id: string
  title: string
  client: string
  category: ProjectCategory
  year: number
  cover?: string
  coverHiRes?: string
  video?: string
  url?: string
  liveUrl?: string
  palette?: string[]
  graphics?: { cover: string, palette?: string[] }
  featured?: boolean
}
