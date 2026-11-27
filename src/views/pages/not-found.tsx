import { usePageMeta } from '@/app/hooks/use-page-meta'
import { Button } from '@/views/components/ui/button'

export function NotFoundPage() {
  usePageMeta({ title: 'Página não encontrada — Sixx Co.', description: 'Essa página não existe.' })

  return (
    <section className="page flex min-h-[80svh] flex-col items-start justify-center pt-28 pb-16">
      <span className="eyebrow mb-6 text-ash">Erro 404</span>
      <h1 className="heading heading-xl mb-10 max-w-[14ch]">Essa página não existe.</h1>
      <Button to="/" arrow>Voltar ao início</Button>
    </section>
  )
}
