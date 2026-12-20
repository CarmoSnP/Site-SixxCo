import { Link } from 'react-router'
import { useI18n } from '@/app/i18n/i18n'
import { projectText } from '@/app/i18n/pt'
import { hasCaseStudy } from '@/app/services/projects'
import type { Project } from '@/app/types/project'
import { ArrowBadge } from '@/views/components/ui/arrow-icon'
import { ProjectMedia } from './project-media'

const COVER_LINK = 'absolute inset-0 z-10 rounded-(--radius-media)'

export function ProjectCard({ project }: { project: Project }) {
  const { t } = useI18n()
  const { id, title, client, category, year, url } = project
  const caseStudy = hasCaseStudy(project)
  const label = t.portfolio.viewProject(title)
  const tags = projectText(t, id)?.tags

  return (
    <article className="group relative">
      {url && <a className={COVER_LINK} href={url} target="_blank" rel="noopener" aria-label={label} />}
      {caseStudy && <Link className={COVER_LINK} to={`/projeto/${id}`} aria-label={label} preventScrollReset />}
      <div className="relative mb-5 aspect-4/3 overflow-hidden rounded-(--radius-media)">
        <ProjectMedia project={project} />
        <span className="absolute top-3 right-3 rounded-full bg-night/70 px-3 py-1.5 text-xs backdrop-blur-md">{t.categories[category].label}</span>
      </div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="heading mb-2 text-4xl">{title}</h3>
          <p className="text-sm text-ash">{client === title ? tags?.[0] : client} · {year}</p>
        </div>
        {(url || caseStudy) && <ArrowBadge className="bg-white/8 group-hover:bg-yellow group-hover:text-ink" />}
      </div>
    </article>
  )
}
