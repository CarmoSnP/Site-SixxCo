import { SITE } from '@/app/config/site'
import { useI18n } from '@/app/i18n/i18n'
import { Button } from '@/views/components/ui/button'
import { Reveal } from '@/views/components/ui/reveal'
import { LogoMotion } from './logo-motion'

const LIFT = 'transition-[color,background-color,border-color,translate,scale,box-shadow] duration-300 ease-spring hover:-translate-y-1 hover:scale-105 hover:shadow-[0_18px_36px_-14px_rgba(28,28,28,.55)] focus-visible:-translate-y-1 focus-visible:scale-105 focus-visible:shadow-[0_18px_36px_-14px_rgba(28,28,28,.55)]'

export function ContactSection() {
  const { t } = useI18n()
  return (
    <section id="contato" className="page pt-[clamp(48px,6vw,80px)] pb-3" aria-labelledby="contato-title">
      <Reveal className="grid items-center gap-8 rounded-(--radius-tile) bg-yellow p-3 text-ink md:grid-cols-[1.1fr_1fr] md:gap-4">
        <div className="px-[clamp(20px,4vw,64px)] pt-[clamp(40px,6vw,88px)] pb-6 text-center md:py-[clamp(48px,7vw,104px)] md:text-left">
          <span className="mb-8 block font-mono text-xs tracking-[.08em] uppercase">{t.contact.eyebrow}</span>
          <h2 id="contato-title" className="heading heading-xl mb-10 max-w-[12ch] max-md:mx-auto md:text-[clamp(72px,8.4vw,136px)]">{t.contact.title}</h2>
          <div className="flex flex-wrap justify-center gap-3 md:justify-start">
            <Button href={SITE.links.whatsapp} variant="dark" external arrow className={LIFT}>{t.contact.whatsapp}</Button>
            <Button href={`mailto:${SITE.email}`} variant="outline" className={`${LIFT} hover:border-ink/70 hover:bg-white/45 focus-visible:bg-white/45`}>{t.contact.email}</Button>
          </div>
        </div>
        <LogoMotion className="aspect-square w-full rounded-[calc(var(--radius-tile)-12px)] md:aspect-auto md:h-full md:min-h-[440px]" />
      </Reveal>
    </section>
  )
}
