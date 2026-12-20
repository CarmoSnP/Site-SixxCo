import { Link } from 'react-router'
import { PLANS } from '@/app/content/stream-pack'
import { usePageMeta } from '@/app/hooks/use-page-meta'
import { ArrowBadge } from '@/views/components/ui/arrow-icon'

const BUDGETS = [
  {
    to: '/orcamentos/streamer',
    label: 'Streamer',
    title: 'Stream Pack',
    text: 'Overlays, alertas, telas e emotes para Twitch e Kick. Escolha um pacote ou monte item por item.',
    from: PLANS[0].price,
  },
]

const TAB = 'flex min-h-11 items-center gap-1.5 rounded-full px-3.5 text-sm whitespace-nowrap transition-colors duration-300 sm:gap-2 sm:px-5 sm:text-[15px]'

export function BudgetsPage() {
  usePageMeta({
    title: 'Orçamentos — Sixx Co.',
    description: 'Monte seu orçamento com a Sixx Co. e veja o valor na hora.',
  })

  return (
    <section className="page pt-36 pb-[clamp(80px,10vw,144px)] md:pt-44">
      <span className="eyebrow mb-6 text-ash">Orçamentos</span>
      <h1 className="heading heading-xl mb-6">Orçamentos<br />com a Sixx</h1>
      <p className="mb-12 max-w-lg text-lg leading-relaxed text-ash">
        Escolha o que você precisa, monte do seu jeito e veja o valor na hora.
      </p>

      <nav className="mb-12 max-w-full overflow-x-auto" aria-label="Tipos de orçamento">
        <div className="inline-flex gap-1 rounded-full bg-graphite p-1">
          <span aria-current="page" className={`${TAB} bg-yellow text-ink`}>
            Todos
            <span className="font-mono text-xs opacity-60">{BUDGETS.length}</span>
          </span>
          {BUDGETS.map(b => (
            <Link key={b.to} to={b.to} className={`${TAB} text-ash hover:text-white`}>{b.label}</Link>
          ))}
        </div>
      </nav>

      <div className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {BUDGETS.map(b => (
          <article key={b.to} className="group relative">
            <Link className="absolute inset-0 z-10 rounded-(--radius-media)" to={b.to} aria-label={`Montar orçamento: ${b.label}`} />
            <div className="relative mb-5 grid aspect-4/3 place-items-center overflow-hidden rounded-(--radius-media) bg-yellow">
              <img className="w-1/3 transition-transform duration-500 ease-brand group-hover:scale-110" src="/assets/img/mark-dark.webp" alt="" width={400} height={400} />
              <span className="absolute top-3 right-3 rounded-full bg-night/80 px-3 py-1.5 text-xs text-white">{b.label}</span>
            </div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="heading mb-2 text-4xl">{b.title}</h2>
                <p className="mb-2 max-w-sm text-sm leading-relaxed text-ash">{b.text}</p>
                <p className="text-sm text-white">A partir de R$ {b.from}</p>
              </div>
              <ArrowBadge className="bg-white/8 group-hover:bg-yellow group-hover:text-ink" />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
