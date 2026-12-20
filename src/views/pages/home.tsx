import { useI18n } from '@/app/i18n/i18n'
import { usePageMeta } from '@/app/hooks/use-page-meta'
import { Faq } from '@/views/components/home/faq'
import { FeaturedWork } from '@/views/components/home/featured-work'
import { Hero } from '@/views/components/home/hero'
import { Manifesto } from '@/views/components/home/manifesto'
import { Process } from '@/views/components/home/process'
import { ServicesExplorer } from '@/views/components/home/services-explorer'

export function HomePage() {
  const { t } = useI18n()
  usePageMeta({ title: t.home.metaTitle, description: t.home.metaDescription })

  return (
    <>
      <Hero />
      <Manifesto />
      <ServicesExplorer />
      <FeaturedWork />
      <Process />
      <Faq />
    </>
  )
}
