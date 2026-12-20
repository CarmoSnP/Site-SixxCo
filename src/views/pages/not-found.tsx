import { usePageMeta } from '@/app/hooks/use-page-meta'
import { useI18n } from '@/app/i18n/i18n'
import { Button } from '@/views/components/ui/button'

export function NotFoundPage() {
  const { t } = useI18n()
  usePageMeta({ title: t.notFound.metaTitle, description: t.notFound.metaDescription })

  return (
    <section className="page flex min-h-[80svh] flex-col items-start justify-center pt-28 pb-16">
      <span className="eyebrow mb-6 text-ash">{t.notFound.eyebrow}</span>
      <h1 className="heading heading-xl mb-10 max-w-[14ch]">{t.notFound.title}</h1>
      <Button to="/" arrow>{t.notFound.back}</Button>
    </section>
  )
}
