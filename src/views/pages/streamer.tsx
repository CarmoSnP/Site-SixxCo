import { useMemo, useRef, useState } from 'react'
import { SITE } from '@/app/config/site'
import { MAX_QTY, PLANS, SERVICES, packTotal, presetFor, type Selection } from '@/app/content/stream-pack'
import { usePageMeta } from '@/app/hooks/use-page-meta'
import { NumberBadge } from '@/views/components/ui/number-badge'

// Tungsten's no-break space glyph is ~25em wide, so swap the NBSP toLocaleString inserts for a plain space
const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0 }).replace(/ /g, ' ')

function Stepper({ value, max, onChange }: { value: number, max: number, onChange: (n: number) => void }) {
  const step = (d: number) => onChange(Math.min(max, Math.max(0, value + d)))
  return (
    <div className="flex items-center gap-1 rounded-full border border-line bg-night p-1">
      <button type="button" aria-label="Remover um" disabled={value <= 0} onClick={() => step(-1)} className="grid size-8 place-items-center rounded-full text-lg text-white transition-colors hover:bg-white/10 disabled:opacity-30">−</button>
      <span className="w-6 text-center font-mono text-sm tabular-nums">{value}</span>
      <button type="button" aria-label="Adicionar um" disabled={value >= max} onClick={() => step(1)} className="grid size-8 place-items-center rounded-full text-lg text-white transition-colors hover:bg-white/10 disabled:opacity-30">+</button>
    </div>
  )
}

export function StreamerPage() {
  usePageMeta({
    title: 'Stream Pack — Sixx Co.',
    description: 'Monte o pacote visual da sua live: overlays, alertas, telas e identidade, no estilo Sixx Co.',
  })

  const [qty, setQty] = useState<Selection>({})
  const [activePlan, setActivePlan] = useState<number | null>(null)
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
  const inputClass = (missing: boolean) => `rounded-full border bg-white/[.035] px-5 py-3 text-white placeholder:text-ash/60 transition-colors focus:outline-none ${missing ? 'border-yellow ring-2 ring-yellow/30' : 'border-line focus:border-yellow'}`

  const total = useMemo(() => packTotal(qty), [qty])
  const selectedCount = SERVICES.reduce((n, s) => n + (qty[s.id] ? 1 : 0), 0)

  const applyPlan = (i: number) => {
    if (activePlan === i) { reset(); return } // clicar no plano já selecionado limpa tudo
    setQty(presetFor(i)); setActivePlan(i)
  }

  const setItem = (id: number, next: number) => {
    setQty({ ...qty, [id]: next })
    setActivePlan(null)
  }

  const reset = () => { setQty({}); setActivePlan(null) }

  const full = PLANS[2].price
  const tier = total === 0 ? 'Monte seu pacote' : total <= 350 ? 'Nível Starter' : total <= 650 ? 'Nível Pro' : total <= full ? 'Nível Full' : `Full + ${brl(total - full)} em extras`

  const mailtoHref = () => {
    const lines = SERVICES.filter(s => qty[s.id]).map(s => `- ${s.name} (x${qty[s.id]}) — ${brl(s.unit * qty[s.id])}`)
    const subject = `Stream Pack — ${channel.trim()} (@${cleanHandle}) — ${brl(total)}`
    const body = `Olá, Sixx!\n\nCanal: ${channel.trim()}\n@: @${cleanHandle}\n\nMontei meu Stream Pack:\n${lines.join('\n')}\n\nTotal: ${brl(total)}`
    return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  // anti-flood: só abre o cliente de e-mail uma vez a cada 15s
  const sendEmail = () => {
    if (cooling || !total) return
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
    <main className="page pt-32 pb-40 md:pt-40">
      <header className="relative mb-14 overflow-hidden rounded-(--radius-tile) bg-ink px-6 py-14 md:px-12 md:py-20">
        <div aria-hidden className="pointer-events-none absolute -top-24 -left-20 size-72 rotate-[37deg] rounded-[90px] border-[56px] border-yellow/90" />
        <div aria-hidden className="pointer-events-none absolute -right-28 -bottom-32 size-80 rotate-[37deg] rounded-[95px] border-[52px] border-yellow/80" />
        <div className="relative max-w-3xl rounded-(--radius-tile) bg-[rgba(0,0,0,.4)] p-6 backdrop-blur-sm md:p-8">
          <span className="eyebrow mb-6 text-ash"><NumberBadge label="∞" />Stream Pack · Twitch & Kick</span>
          <h1 className="heading heading-xl mb-6">Monte a cara<br />da sua live</h1>
          <p className="max-w-xl text-lg leading-relaxed text-white/80">
            Escolha um pacote pronto ou selecione item por item, até {MAX_QTY} de cada. O valor vai somando em tempo real, e o que passar do pacote é cobrado à parte.
          </p>
        </div>
      </header>

      <section aria-labelledby="planos-title" className="mb-16">
        <h2 id="planos-title" className="mb-6 font-mono text-xs tracking-[.08em] text-ash uppercase">Pacotes prontos — clique para preencher</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {PLANS.map((plan, i) => {
            const active = activePlan === i
            return (
              <button
                key={plan.name}
                type="button"
                onClick={() => applyPlan(i)}
                aria-pressed={active}
                className={`group flex flex-col items-start rounded-(--radius-tile) border p-6 text-left transition-colors ${active ? 'border-yellow bg-yellow text-ink' : 'border-line bg-white/[.035] text-white hover:border-white/30'}`}
              >
                <span className={`font-mono text-[11px] tracking-[.14em] uppercase ${active ? 'text-ink/60' : 'text-ash'}`}>{plan.tag}</span>
                <span className="heading mt-2 text-5xl">{plan.name}</span>
                <span className={`mt-1 text-3xl font-semibold tracking-tight ${active ? 'text-ink' : 'text-yellow'}`}>{brl(plan.price)}</span>
                <span className={`mt-3 text-sm leading-relaxed ${active ? 'text-ink/70' : 'text-ash'}`}>{plan.blurb}</span>
              </button>
            )
          })}
        </div>
      </section>

      <section aria-labelledby="canal-title" className="mb-10">
        <h2 id="canal-title" className="mb-6 pl-5 font-mono text-xs tracking-[.08em] text-ash uppercase">Seu canal</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="flex flex-col gap-2">
            <span className="pl-5 text-sm text-ash">Nome do canal</span>
            <input
              ref={channelRef}
              aria-invalid={missingChannel}
              value={channel}
              onChange={e => setChannel(e.target.value)}
              maxLength={60}
              placeholder="Ex.: Sixx Gaming"
              className={inputClass(missingChannel)}
            />
            {missingChannel && <span className="pl-5 font-mono text-xs text-yellow">Informe o nome do canal</span>}
          </label>
          <label className="flex flex-col gap-2">
            <span className="pl-5 text-sm text-ash">@ do canal</span>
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
            {missingHandle && <span className="pl-5 font-mono text-xs text-yellow">Informe o @ do canal</span>}
          </label>
        </div>
      </section>

      <div className="sticky top-24 z-20 mb-10 rounded-(--radius-tile) border border-line bg-graphite/95 p-5 backdrop-blur md:p-6">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] tracking-[.14em] text-ash uppercase">{tier} · {selectedCount} {selectedCount === 1 ? 'item' : 'itens'}</span>
            <p className="heading text-5xl whitespace-nowrap text-white">{brl(total)}</p>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" onClick={reset} className="rounded-full px-4 py-2 text-sm text-ash transition-colors hover:text-white">Limpar</button>
            <button
              type="button"
              onClick={sendEmail}
              disabled={!total || cooling}
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-yellow px-6 text-[15px] font-medium text-ink transition-colors duration-300 hover:bg-yellow-soft disabled:opacity-40"
            >
              {cooling ? 'E-mail aberto ✓' : 'Enviar por e-mail'}
            </button>
          </div>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-night">
          <div className="h-full rounded-full bg-yellow transition-[width] duration-300" style={{ width: `${Math.min(100, (total / full) * 100)}%` }} />
        </div>
        {(missingChannel || missingHandle) && (
          <p role="alert" className="mt-4 flex items-center gap-3 rounded-full border border-yellow/40 bg-yellow/10 py-2 pr-4 pl-2 text-sm text-white">
            <span aria-hidden className="grid size-6 flex-none place-items-center rounded-full bg-yellow font-mono text-xs font-medium text-ink">!</span>
            Preencha {missingChannel && missingHandle ? 'o nome e o @' : missingChannel ? 'o nome' : 'o @'} do canal para enviar o pedido.
          </p>
        )}
      </div>

      <section aria-labelledby="itens-title" className="mb-10">
        <h2 id="itens-title" className="mb-6 font-mono text-xs tracking-[.08em] text-ash uppercase">Ou escolha item por item</h2>
        <ul className="overflow-hidden rounded-(--radius-media) border border-line">
          {SERVICES.map((s, i) => {
            const n = qty[s.id] ?? 0
            return (
              <li key={s.id} className={`flex flex-wrap items-center gap-4 px-4 py-4 md:px-6 ${i % 2 ? 'bg-white/[.02]' : ''} ${n ? 'bg-yellow/[.06]' : ''}`}>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-white">{s.name}</p>
                  <p className="font-mono text-xs text-ash">{brl(s.unit)} / un. · até {MAX_QTY}</p>
                </div>
                {n > 0 && <span className="font-mono text-sm text-yellow tabular-nums">{brl(s.unit * n)}</span>}
                <Stepper value={n} max={MAX_QTY} onChange={v => setItem(s.id, v)} />
              </li>
            )
          })}
        </ul>
      </section>
    </main>
  )
}
