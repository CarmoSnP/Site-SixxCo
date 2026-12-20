import { PROJECTS } from '@/app/content/projects'
import { useI18n } from '@/app/i18n/i18n'
import { featuredProjects } from '@/app/services/projects'
import { ProjectGrid } from '@/views/components/portfolio/project-grid'
import { Button } from '@/views/components/ui/button'
import { SectionHead } from '@/views/components/ui/section-head'

const FEATURED = featuredProjects(PROJECTS)

export function FeaturedWork() {
  const { t } = useI18n()
  return (
    <section className="py-[clamp(96px,12vw,176px)]" aria-labelledby="destaques-title">
      <div className="page">
        <SectionHead
          index="03"
          eyebrow={t.featured.eyebrow}
          titleId="destaques-title"
          title={<>{t.featured.title[0]}<br />{t.featured.title[1]}</>}
          aside={<Button to="/portfolio" variant="outline" arrow>{t.featured.viewAll}</Button>}
        />
        <ProjectGrid projects={FEATURED} />
      </div>
    </section>
  )
}
