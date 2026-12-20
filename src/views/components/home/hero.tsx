import { useI18n } from '@/app/i18n/i18n'
import { Button } from '@/views/components/ui/button'
import { HeroStage } from './hero-stage'
import { RotatingWord } from './rotating-word'

export function Hero() {
  const { t } = useI18n()
  const { sites, design, motion } = t.categories

  return (
    <section className="page pt-32 pb-[clamp(64px,8vw,120px)] md:pt-36">
      <div className="mb-14 flex flex-wrap items-center justify-between gap-4 font-mono text-xs tracking-[.08em] text-ash uppercase">
        <span>{t.hero.studio}</span>
        <span className="rounded-full border border-line px-4 py-2 text-white">{sites.label} · {design.label} · {motion.label}</span>
        <span className="max-md:hidden">{t.hero.tagline}</span>
      </div>

      <h1 className="heading heading-xl text-center">
        <span className="sr-only">{t.hero.srTitle}</span>
        <span aria-hidden="true">
          {t.hero.titleStart}<br />{t.hero.titleIn} <RotatingWord words={[sites.label, design.label, motion.label]} />
        </span>
      </h1>

      <p className="mx-auto mt-10 max-w-xl text-center text-lg leading-relaxed text-ash">{t.hero.lead}</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Button to="/portfolio" arrow>{t.hero.viewPortfolio}</Button>
        <Button href="#servicos" variant="outline">{t.hero.viewServices}</Button>
      </div>

      <HeroStage />
    </section>
  )
}
