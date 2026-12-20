import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import { SITE } from '@/app/config/site'
import { GIFTS, MAX_QTY, PLANS, SERVICES, SERVICE_GROUPS, TERMS } from '@/app/content/stream-pack'
import { usePageMeta } from '@/app/hooks/use-page-meta'
import { itemCost, presetFor, quote, type Selection } from '@/app/services/stream-pack'
import { ArrowIcon } from '@/views/components/ui/arrow-icon'

// Tungsten's no-break space glyph is ~25em wide, so swap the NBSP toLocaleString inserts for a plain space
const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0 }).replace(/ /g, ' ')

// Light, brushed-silver theme taken from the BannerSixxDMs artwork, to set this page apart from the dark site
const METAL = 'border border-[#d6d6d6] bg-[linear-gradient(145deg,#ffffff,#e2e2e2)]'
const SECTION_TITLE = 'text-2xl font-semibold tracking-tight text-ink'

function Stepper({ value, max, label, onChange }: { value: number, max: number, label: string, onChange: (n: number) => void }) {
  const step = (d: number) => onChange(Math.min(max, Math.max(0, value + d)))
  const btn = 'grid size-8 place-items-center rounded-full text-lg text-ink transition-colors hover:bg-ink/8 disabled:opacity-25'
  return (
    <div className="flex items-center gap-1 rounded-full border border-[#d6d6d6] bg-[#f1f1f1] p-1">
      <button type="button" aria-label={`Remover um: ${label}`} disabled={value <= 0} onClick={() => step(-1)} className={btn}>−</button>
      <span className="w-6 text-center font-mono text-sm text-ink tabular-nums">{value}</span>
      <button type="button" aria-label={`Adicionar um: ${label}`} disabled={value >= max} onClick={() => step(1)} className={btn}>+</button>
    </div>
  )
}

export function StreamerPage() {
  usePageMeta({
    title: 'Stream Pack — Sixx Co.',
    description: 'Monte o pacote visual da sua live: overlays, alertas, telas e identidade, no estilo Sixx Co.',
  })

  const [qty, setQty] = useState<Selection>({})
  const [cooling, setCooling] = useState(false)
  const [channel, setChannel] = useState('')
  const [handle, setHandle] = useState('')
  const cleanHandle = handle.trim().replace(/^@+/, '')
  const hasChannel = channel.trim() !== '' && cleanHandle !== ''
  const [triedSend, setTriedSend] = useState(false)
  const channelRef = useRef<HTMLInputElement>(null)
  const handleRef = useRef<HTMLInputElement>(null)
  const missingChannel = triedSend && channel.trim() === ''
  const missingHandle = triedSend && cleanHandle === ''
  const inputClass = (missing: boolean) => `rounded-full border bg-white px-5 py-3 text-ink placeholder:text-stone/60 transition-colors focus:outline-none ${missing ? 'border-ink ring-4 ring-yellow' : 'border-[#d6d6d6] focus:border-ink'}`

  const q = useMemo(() => quote(qty), [qty])
  const selectedCount = SERVICES.reduce((n, s) => n + (qty[s.id] ? 1 : 0), 0)
  const planQty = (id: string) => q.plan?.includes[id] ?? 0

  const reset = () => setQty({})
  // clicking the plan the selection is already priced on clears everything
  const applyPlan = (i: number) => (q.plan === PLANS[i] ? reset() : setQty(presetFor(PLANS[i])))
  const setItem = (id: string, next: number) => setQty({ ...qty, [id]: next })

  const full = PLANS[2].price
  const summary = q.total === 0
    ? 'Monte seu pacote'
    : q.plan ? `Plano ${q.plan.name}${q.extras ? ` + ${brl(q.extras)} em extras` : ''}` : 'Itens avulsos'

  // what one line costs: units covered by the plan are included, the rest is charged on top
  const lineLabel = (id: string, n: number) => {
    const item = SERVICES.find(s => s.id === id)!
    const included = Math.min(n, planQty(id))
    if (n === 0) return null
    if (included === n) return 'Incluso no plano'
    return `${included ? '+' : ''}${brl(itemCost(item, n - included))}`
  }

  const mailtoHref = () => {
    const lines = SERVICES.filter(s => qty[s.id]).map(s => `- ${s.name} (x${qty[s.id]}) — ${lineLabel(s.id, qty[s.id])}`)
    const pricing = q.plan
      ? `Plano ${q.plan.name}: ${brl(q.plan.price)}${q.extras ? `\nExtras: ${brl(q.extras)}` : ''}\n`
      : ''
    const subject = `Stream Pack — ${channel.trim()} (@${cleanHandle}) — ${brl(q.total)}`
    const body = `Olá, Sixx!\n\nCanal: ${channel.trim()}\n@: @${cleanHandle}\n\nMontei meu Stream Pack:\n${lines.join('\n')}\n\n${pricing}Total: ${brl(q.total)}`
    return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  // anti-flood: só abre o cliente de e-mail uma vez a cada 15s
  const sendEmail = () => {
    if (cooling || !q.total) return
    if (!hasChannel) {
      setTriedSend(true)
      const empty = channel.trim() === '' ? channelRef.current : handleRef.current
      empty?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      empty?.focus({ preventScroll: true })
      return
    }
    window.location.href = mailtoHref()
    setCooling(true)
    setTimeout(() => setCooling(false), 15000)
  }

  return (
    <div className="bg-[#f1f1f1] text-ink">
      <main className="page pt-32 pb-40 md:pt-40">
        <Link to="/orcamentos" className="group mb-8 inline-flex items-center gap-2 text-sm text-stone transition-colors hover:text-ink">
          <ArrowIcon className="-rotate-135 transition-transform duration-300 group-hover:-translate-x-1" />
          Voltar para orçamentos
        </Link>

        <header className="mb-16">
          <img
            className="mb-10 w-full"
            src="/assets/img/streamer-banner.jpg"
            alt="Símbolo da Sixx em hexágonos de metal escovado sobre contornos amarelos"
            width={1360}
            height={480}
            fetchPriority="high"
          />
          <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <div>
              <p className="mb-5 text-sm text-stone">Stream Pack para Twitch e Kick</p>
              <h1 className="heading heading-lg">Monte a cara<br />da sua live</h1>
            </div>
            <p className="max-w-md text-lg leading-relaxed text-stone">
              Escolha um plano pronto ou selecione item por item, até {MAX_QTY} de cada. Os packs entram com desconto sozinhos, e o que passar do plano é cobrado à parte.
            </p>
          </div>
        </header>

        <section aria-labelledby="planos-title" className="mb-16">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="planos-title" className={SECTION_TITLE}>Planos completos</h2>
            <p className="text-sm text-stone">Clique para preencher. Clique de novo para limpar.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {PLANS.map((plan, i) => {
              const active = q.plan === plan
              return (
                <button
                  key={plan.name}
                  type="button"
                  onClick={() => applyPlan(i)}
                  aria-pressed={active}
                  className={`flex flex-col items-start rounded-(--radius-tile) p-6 text-left text-ink transition-colors ${active ? 'border border-yellow bg-yellow' : `${METAL} hover:border-ink/40`}`}
                >
                  <span className="text-sm text-stone">{plan.tag}</span>
                  <span className="heading mt-2 text-5xl">{plan.name}</span>
                  <span className="mt-1 text-3xl font-semibold tracking-tight">{brl(plan.price)}</span>
                  <span className={`mt-3 text-sm leading-relaxed ${active ? 'text-ink/75' : 'text-stone'}`}>{plan.blurb}</span>
                </button>
              )
            })}
          </div>
        </section>

        <section aria-labelledby="canal-title" className="mb-10">
          <h2 id="canal-title" className={`mb-6 pl-5 ${SECTION_TITLE}`}>Seu canal</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="pl-5 text-sm text-stone">Nome do canal</span>
              <input
                ref={channelRef}
                aria-invalid={missingChannel}
                value={channel}
                onChange={e => setChannel(e.target.value)}
                maxLength={60}
                placeholder="Ex.: Sixx Gaming"
                className={inputClass(missingChannel)}
              />
              {missingChannel && <span className="pl-5 text-sm font-medium text-ink">Informe o nome do canal</span>}
            </label>
            <label className="flex flex-col gap-2">
              <span className="pl-5 text-sm text-stone">@ do canal</span>
              <input
                ref={handleRef}
                aria-invalid={missingHandle}
                value={handle}
                onChange={e => setHandle(e.target.value)}
                maxLength={40}
                placeholder="@seucanal"
                autoCapitalize="none"
                spellCheck={false}
                className={inputClass(missingHandle)}
              />
              {missingHandle && <span className="pl-5 text-sm font-medium text-ink">Informe o @ do canal</span>}
            </label>
          </div>
        </section>

        <div className="sticky top-24 z-20 mb-10 rounded-(--radius-tile) bg-ink/95 p-5 text-white backdrop-blur md:p-6">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-sm text-ash">{summary}, {selectedCount} {selectedCount === 1 ? 'item' : 'itens'}</span>
              <p className="heading text-5xl whitespace-nowrap">{brl(q.total)}</p>
              {q.plan && <p className="mt-1 text-sm text-yellow">Você economiza {brl(q.aLaCarte - q.total)} em relação ao avulso</p>}
            </div>
            <div className="flex items-center gap-3">
              <button type="button" onClick={reset} className="rounded-full px-4 py-2 text-sm text-ash transition-colors hover:text-white">Limpar</button>
              <button
                type="button"
                onClick={sendEmail}
                disabled={!q.total || cooling}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-yellow px-6 text-[15px] font-medium text-ink transition-colors duration-300 hover:bg-yellow-soft disabled:opacity-40"
              >
                {cooling ? 'E-mail aberto ✓' : 'Enviar por e-mail'}
              </button>
            </div>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-yellow transition-[width] duration-300" style={{ width: `${Math.min(100, (q.total / full) * 100)}%` }} />
          </div>
          {(missingChannel || missingHandle) && (
            <p role="alert" className="mt-4 flex items-center gap-3 rounded-full border border-yellow/40 bg-yellow/10 py-2 pr-4 pl-2 text-sm">
              <span aria-hidden className="grid size-6 flex-none place-items-center rounded-full bg-yellow font-mono text-xs font-medium text-ink">!</span>
              Preencha {missingChannel && missingHandle ? 'o nome e o @' : missingChannel ? 'o nome' : 'o @'} do canal para enviar o pedido.
            </p>
          )}
        </div>

        <section aria-labelledby="itens-title" className="mb-16">
          <h2 id="itens-title" className={`mb-6 ${SECTION_TITLE}`}>Ou escolha item por item</h2>
          <div className="grid gap-8">
            {SERVICE_GROUPS.map(group => (
              <div key={group.title}>
                <h3 className="mb-3 text-sm font-medium text-stone">{group.title}</h3>
                <ul className="divide-y divide-[#e3e3e3] overflow-hidden rounded-(--radius-media) border border-[#d6d6d6] bg-white">
                  {group.items.map(s => {
                    const n = qty[s.id] ?? 0
                    const line = lineLabel(s.id, n)
                    return (
                      <li key={s.id} className={`flex flex-wrap items-center gap-4 px-4 py-4 transition-colors md:px-6 ${n ? 'bg-yellow/25' : ''}`}>
                        <div className="min-w-0 flex-1">
                          <p className="font-medium">{s.name}</p>
                          <p className="text-sm text-stone">{s.spec}</p>
                          <p className="text-sm text-stone">
                            {brl(s.unit)} por unidade{s.pack && <>, ou {s.pack.size} por {brl(s.pack.price)}</>}
                          </p>
                        </div>
                        {line && <span className={`text-sm font-medium ${line.includes('R$') ? 'font-mono tabular-nums' : 'text-stone'}`}>{line}</span>}
                        <Stepper value={n} max={MAX_QTY} label={s.name} onChange={v => setItem(s.id, v)} />
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="brindes-title" className="mb-16 grid gap-8 md:grid-cols-2">
          <div className={`self-start rounded-(--radius-tile) p-6 md:p-8 ${METAL}`}>
            <h2 id="brindes-title" className={`mb-5 ${SECTION_TITLE}`}>Brindes inclusos</h2>
            <ul className="grid gap-3">
              {GIFTS.map(gift => (
                <li key={gift.name} className="flex items-start gap-3">
                  <span aria-hidden className="mt-1.5 size-2.5 flex-none rounded-full bg-yellow ring-1 ring-ink/20" />
                  <span><span className="font-medium">{gift.name}</span> <span className="text-stone">— {gift.spec}</span></span>
                </li>
              ))}
            </ul>
          </div>
          <div className="p-2 md:p-4">
            <h2 className={`mb-5 ${SECTION_TITLE}`}>Condições</h2>
            <ul className="grid gap-3 text-sm leading-relaxed text-stone">
              {TERMS.map(term => <li key={term}>{term}</li>)}
            </ul>
          </div>
        </section>
      </main>
    </div>
  )
}
