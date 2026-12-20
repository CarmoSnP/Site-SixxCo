import { useI18n } from '@/app/i18n/i18n'
import type { Project } from '@/app/types/project'
import { Button } from '@/views/components/ui/button'
import { Reveal } from '@/views/components/ui/reveal'
import { ProjectCard } from './project-card'

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const { t } = useI18n()
  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-start gap-6 rounded-(--radius-tile) border border-dashed border-white/20 p-10">
        <p className="heading heading-md">{t.portfolio.empty}</p>
        <Button to="/portfolio" variant="outline" arrow>{t.portfolio.viewAllProjects}</Button>
      </div>
    )
  }
  return (
    <ul className="grid gap-x-5 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, i) => (
        <Reveal as="li" key={project.id} delay={((i % 3) + 1) as 1 | 2 | 3}>
          <ProjectCard project={project} />
        </Reveal>
      ))}
    </ul>
  )
}
