import { PROJECTS } from '@/app/content/projects'
import { featuredProjects } from '@/app/services/projects'
import { ProjectGrid } from '@/views/components/portfolio/project-grid'
import { Button } from '@/views/components/ui/button'
import { SectionHead } from '@/views/components/ui/section-head'

const FEATURED = featuredProjects(PROJECTS)

export function FeaturedWork() {
  return (
    <section className="py-[clamp(96px,12vw,176px)]" aria-labelledby="destaques-title">
      <div className="page">
        <SectionHead
          index="03"
          eyebrow="Trabalhos"
          titleId="destaques-title"
          title={<>Feito pela<br />Sixx.</>}
          aside={<Button to="/portfolio" variant="outline" arrow>Ver todos</Button>}
        />
        <ProjectGrid projects={FEATURED} />
      </div>
    </section>
  )
}
