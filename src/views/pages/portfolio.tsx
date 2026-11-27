import { Navigate, useParams } from 'react-router'
import { PROJECTS } from '@/app/content/projects'
import { usePageMeta } from '@/app/hooks/use-page-meta'
import { categoryLabel, filterByCategory, isCategory } from '@/app/services/projects'
import { CategoryTabs } from '@/views/components/portfolio/category-tabs'
import { ProjectGrid } from '@/views/components/portfolio/project-grid'

export function PortfolioPage() {
  const { category } = useParams()
  const valid = isCategory(category)
  const label = valid ? categoryLabel(category) : 'Portfólio'

  usePageMeta({
    title: `${label} — Sixx Co.`,
    description: 'Sites, motion e design feitos pela Sixx Co. para nossos clientes.',
  })

  if (category && !valid) return <Navigate to="/portfolio" replace />

  return (
    <section className="page pt-36 pb-[clamp(80px,10vw,144px)] md:pt-44">
      <span className="eyebrow mb-6 text-ash">Portfólio</span>
      <h1 className="heading heading-xl mb-6 max-w-[16ch]">Projetos feitos para nossos clientes.</h1>
      <p className="mb-12 max-w-lg text-lg leading-relaxed text-ash">
        Uma seleção de sites, animações e peças de design criados pela Sixx Co.
      </p>
      <CategoryTabs />
      <ProjectGrid projects={filterByCategory(PROJECTS, valid ? category : undefined)} />
    </section>
  )
}
