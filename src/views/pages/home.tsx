import { usePageMeta } from '@/app/hooks/use-page-meta'
import { Faq } from '@/views/components/home/faq'
import { FeaturedWork } from '@/views/components/home/featured-work'
import { Hero } from '@/views/components/home/hero'
import { Manifesto } from '@/views/components/home/manifesto'
import { Process } from '@/views/components/home/process'
import { ServicesExplorer } from '@/views/components/home/services-explorer'

export function HomePage() {
  usePageMeta({
    title: 'Sixx Co. — Sites, design e motion',
    description: 'Sixx Co.: estúdio de sites, design e motion. Conheça os projetos que criamos para nossos clientes.',
  })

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
