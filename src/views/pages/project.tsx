import { useEffect } from 'react'
import { Link, Navigate, useNavigationType, useParams } from 'react-router'
import { PROJECTS } from '@/app/content/projects'
import { usePageMeta } from '@/app/hooks/use-page-meta'
import { useReducedMotion } from '@/app/hooks/use-reduced-motion'
import { scrollToTop } from '@/app/hooks/use-smooth-scroll'
import { useI18n } from '@/app/i18n/i18n'
import { projectText } from '@/app/i18n/pt'
import { hasCaseStudy, nextCaseStudy } from '@/app/services/projects'
import { ArrowBadge, ArrowIcon } from '@/views/components/ui/arrow-icon'
import { Button } from '@/views/components/ui/button'
import { Reveal } from '@/views/components/ui/reveal'

function PaletteList({ colors, title, titleId }: { colors: string[], title: string, titleId: string }) {
  return (
    <Reveal as="section" className="mt-16" aria-labelledby={titleId}>
      <h2 id={titleId} className="mb-6 font-mono text-xs tracking-[.08em] text-ash uppercase">{title}</h2>
      <ul className="grid grid-cols-2 gap-3 sm:auto-cols-fr sm:grid-flow-col sm:grid-cols-none">
        {colors.map(color => (
          <li key={color} className="overflow-hidden rounded-(--radius-media) ring-1 ring-line">
            <span className="block aspect-[4/3]" style={{ background: color }} />
            <span className="block bg-graphite px-4 py-3 font-mono text-sm uppercase">{color}</span>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}

export function ProjectPage() {
  const { t } = useI18n()
  const { id } = useParams()
  const project = PROJECTS.find(p => p.id === id)
  const text = project && projectText(t, project.id)
  const navigationType = useNavigationType()
  const reduced = useReducedMotion()

  useEffect(() => {
    if (navigationType === 'PUSH') scrollToTop()
  }, [id, navigationType])

  usePageMeta({
    title: `${project?.title ?? t.project.fallbackTitle} — Sixx Co.`,
    description: text?.summary ?? t.project.fallbackDescription,
  })

  if (!project || !text || !hasCaseStudy(project)) return <Navigate to="/portfolio" replace />

  const { title, client, category, year, cover, video, palette = [], liveUrl, graphics } = project
  const { summary, tags, features = [] } = text
  const categoryLabel = t.categories[category].label
  const next = nextCaseStudy(PROJECTS, project.id)
  const facts = [
    { label: t.project.facts.client, value: client },
    { label: t.project.facts.year, value: String(year) },
    { label: t.project.facts.category, value: categoryLabel },
    { label: t.project.facts.deliverables, value: tags.join(', ') },
  ]

  return (
    <article className="page pt-32 pb-[clamp(64px,8vw,112px)] md:pt-40">
      <Link
        to={`/portfolio/${category}`}
        className="group mb-10 inline-flex items-center gap-2 text-sm text-ash transition-colors hover:text-white"
      >
        <ArrowIcon className="-rotate-135 transition-transform duration-300 group-hover:-translate-x-1" />
        {t.project.back}
      </Link>

      <header className="mb-12 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <span className="mb-6 inline-block rounded-full bg-white/8 px-3 py-1.5 text-xs">{categoryLabel} · {year}</span>
          <h1 className="heading heading-xl">{title}</h1>
        </div>
        <div className="flex max-w-md flex-col items-start gap-6">
          <p className="text-lg leading-relaxed text-white/80">{summary}</p>
          {(liveUrl || graphics) && (
            <div className="flex flex-wrap gap-3">
              {liveUrl && <Button href={liveUrl} external arrow>{t.project.visitSite}</Button>}
              {graphics && <Button href="#material-grafico" variant="outline">{t.project.graphics}</Button>}
            </div>
          )}
        </div>
      </header>

      <dl className="mb-12 grid grid-cols-2 gap-px overflow-hidden rounded-(--radius-media) bg-line md:grid-cols-4">
        {facts.map(fact => (
          <div key={fact.label} className="bg-night p-5">
            <dt className="mb-2 font-mono text-[11px] tracking-[.08em] text-ash uppercase">{fact.label}</dt>
            <dd className="text-white">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <Reveal>
        {category === 'sites'
          ? (
            <figure className="overflow-hidden rounded-(--radius-tile) border border-line bg-graphite">
              <div className="flex items-center gap-2 border-b border-line px-5 py-4">
                {[0, 1, 2].map(i => <span key={i} className="size-3 rounded-full bg-white/15" />)}
                <span className="mx-auto truncate rounded-full bg-white/6 px-6 py-1.5 font-mono text-xs text-ash">{liveUrl?.replace(/^https?:\/\/|\/$/g, '')}</span>
              </div>
              <div className="h-[min(78svh,760px)] overflow-y-auto overscroll-contain" data-lenis-prevent="" tabIndex={0} aria-label={t.project.previewLabel(title)}>
                <img
                  className="w-full"
                  src={cover}
                  srcSet={project.coverHiRes ? `${cover} 1320w, ${project.coverHiRes} 2640w` : undefined}
                  sizes="(min-width: 1400px) 1320px, 100vw"
                  alt={t.project.homeAlt(title)}
                  width={1320}
                  height={3908}
                  fetchPriority="high"
                />
              </div>
              <figcaption className="border-t border-line px-5 py-3 text-xs text-ash">{t.project.previewCaption}</figcaption>
            </figure>
          )
          : video
            ? (
              <video
                className="w-full rounded-(--radius-tile) bg-black"
                src={video}
                poster={cover}
                muted
                loop
                playsInline
                autoPlay={!reduced}
                controls
                aria-label={t.project.videoLabel(title)}
              />
            )
            : <img className="w-full rounded-(--radius-tile)" src={cover} alt={t.project.moodboardAlt(title)} width={1200} height={900} fetchPriority="high" />}
      </Reveal>

      {features.length > 0 && (
        <section className="mt-16" aria-labelledby="recursos-title">
          <h2 id="recursos-title" className="mb-6 font-mono text-xs tracking-[.08em] text-ash uppercase">{t.project.features}</h2>
          <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => (
              <Reveal as="li" key={feature.title} delay={((i % 3) + 1) as 1 | 2 | 3} className="flex flex-col gap-4 rounded-(--radius-media) border border-white/8 bg-white/[.035] p-6">
                <span className="font-mono text-xs text-yellow">0{i + 1}</span>
                <h3 className="heading text-4xl">{feature.title}</h3>
                <p className="leading-relaxed text-ash">{feature.text}</p>
              </Reveal>
            ))}
          </ul>
        </section>
      )}

      {graphics && (
        <section id="material-grafico" className="mt-20 scroll-mt-28" aria-labelledby="material-title">
          <div className="mb-8 grid gap-6 border-t border-line pt-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <span className="mb-4 block font-mono text-xs tracking-[.08em] text-ash uppercase">{t.project.graphicsEyebrow}</span>
              <h2 id="material-title" className="heading heading-lg">{t.project.graphics}</h2>
            </div>
            <p className="max-w-md text-lg leading-relaxed text-white/80">{text.graphics}</p>
          </div>
          <Reveal>
            <img className="w-full rounded-(--radius-tile)" src={graphics.cover} alt={t.project.graphicsAlt(title)} width={1200} height={900} loading="lazy" />
          </Reveal>
          {graphics.palette && <PaletteList colors={graphics.palette} title={t.project.palette} titleId="material-paleta" />}
        </section>
      )}

      {palette.length > 0 && <PaletteList colors={palette} title={t.project.palette} titleId="paleta-title" />}

      {next && (
        <Link
          to={`/projeto/${next.id}`}
          preventScrollReset
          className="group mt-20 grid items-center gap-6 rounded-(--radius-tile) bg-graphite p-3 transition-colors hover:bg-white/10 md:grid-cols-[280px_1fr_auto] md:pr-8"
        >
          <img className="aspect-4/3 w-full rounded-[calc(var(--radius-tile)-10px)] object-cover object-top" src={next.cover} alt="" width={1200} height={900} loading="lazy" />
          <div className="px-3 md:px-0">
            <span className="mb-2 block font-mono text-[11px] tracking-[.08em] text-ash uppercase">{t.project.next} · {t.categories[next.category].label}</span>
            <span className="heading heading-md">{next.title}</span>
          </div>
          <ArrowBadge className="mx-3 mb-3 bg-yellow text-ink md:m-0" />
        </Link>
      )}
    </article>
  )
}
