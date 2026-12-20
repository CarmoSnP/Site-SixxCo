import type { Project, ProjectCategory } from '@/app/types/project'

// Display order. Labels, descriptions and deliverables are in the i18n dictionaries (`categories`).
export const CATEGORIES: ProjectCategory[] = ['sites', 'motion', 'design']

export const isCategory = (value: string | undefined): value is ProjectCategory =>
  CATEGORIES.includes(value as ProjectCategory)

export const filterByCategory = (projects: Project[], category?: ProjectCategory) =>
  category ? projects.filter(p => p.category === category) : projects

export const featuredProjects = (projects: Project[]) => projects.filter(p => p.featured)

export const countByCategory = (projects: Project[], category: ProjectCategory) =>
  projects.filter(p => p.category === category).length

export const hasCaseStudy = (project: Project) => !project.url && Boolean(project.cover)

export const nextCaseStudy = (projects: Project[], id: string) => {
  const studies = projects.filter(hasCaseStudy)
  const index = studies.findIndex(p => p.id === id)
  return index === -1 || studies.length < 2 ? undefined : studies[(index + 1) % studies.length]
}
