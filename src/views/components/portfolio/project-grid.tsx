import type { Project } from '@/app/types/project'
import { Button } from '@/views/components/ui/button'
import { Reveal } from '@/views/components/ui/reveal'
import { ProjectCard } from './project-card'

export function ProjectGrid({ projects }: { projects: Project[] }) {
  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-start gap-6 rounded-(--radius-tile) border border-dashed border-white/20 p-10">
        <p className="heading heading-md">Novos projetos chegando por aqui.</p>
        <Button to="/portfolio" variant="outline" arrow>Ver todos os projetos</Button>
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
