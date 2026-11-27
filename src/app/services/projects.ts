import type { Project, ProjectCategory } from '@/app/types/project'

interface Category {
  value: ProjectCategory
  label: string
  description: string
  deliverables: string[]
}

export const CATEGORIES: Category[] = [
  {
    value: 'sites',
    label: 'Sites',
    description: 'Sites rápidos, responsivos e pensados para converter visitantes em clientes.',
    deliverables: ['Landing pages', 'Institucionais', 'E-commerce'],
  },
  {
    value: 'motion',
    label: 'Motion',
    description: 'Animações que dão ritmo e personalidade à marca em qualquer tela.',
    deliverables: ['Vinhetas', 'Logo animado', 'Reels'],
  },
  {
    value: 'design',
    label: 'Design',
    description: 'Identidades e peças gráficas consistentes, do logo ao feed.',
    deliverables: ['Identidade visual', 'Social media', 'Peças gráficas'],
  },
]

export const isCategory = (value: string | undefined): value is ProjectCategory =>
  CATEGORIES.some(c => c.value === value)

export const filterByCategory = (projects: Project[], category?: ProjectCategory) =>
  category ? projects.filter(p => p.category === category) : projects

export const featuredProjects = (projects: Project[]) => projects.filter(p => p.featured)

export const countByCategory = (projects: Project[], category: ProjectCategory) =>
  projects.filter(p => p.category === category).length

export const categoryLabel = (category: ProjectCategory) =>
  CATEGORIES.find(c => c.value === category)!.label

export const hasCaseStudy = (project: Project) => !project.url && Boolean(project.cover)

export const nextCaseStudy = (projects: Project[], id: string) => {
  const studies = projects.filter(hasCaseStudy)
  const index = studies.findIndex(p => p.id === id)
  return index === -1 || studies.length < 2 ? undefined : studies[(index + 1) % studies.length]
}
