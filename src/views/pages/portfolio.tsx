import { Navigate, useParams } from 'react-router'
import { PROJECTS } from '@/app/content/projects'
import { usePageMeta } from '@/app/hooks/use-page-meta'
import { useI18n } from '@/app/i18n/i18n'
import { filterByCategory, isCategory } from '@/app/services/projects'
import { CategoryTabs } from '@/views/components/portfolio/category-tabs'
import { ProjectGrid } from '@/views/components/portfolio/project-grid'

export function PortfolioPage() {
  const { t } = useI18n()
  const { category } = useParams()
  const valid = isCategory(category)
  const label = valid ? t.categories[category].label : t.portfolio.eyebrow

  usePageMeta({ title: `${label} — Sixx Co.`, description: t.portfolio.metaDescription })

  if (category && !valid) return <Navigate to="/portfolio" replace />

  return (
    <section className="page pt-36 pb-[clamp(80px,10vw,144px)] md:pt-44">
      <span className="eyebrow mb-6 text-ash">{t.portfolio.eyebrow}</span>
      <h1 className="heading heading-xl mb-6 max-w-[16ch]">{t.portfolio.title}</h1>
      <p className="mb-12 max-w-lg text-lg leading-relaxed text-ash">{t.portfolio.lead}</p>
      <CategoryTabs />
      <ProjectGrid projects={filterByCategory(PROJECTS, valid ? category : undefined)} />
    </section>
  )
}
