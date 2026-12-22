import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import { SITE } from '@/app/config/site'
import { MAX_QTY, PLANS, SERVICES, SERVICE_GROUPS } from '@/app/content/stream-pack'
import { usePageMeta } from '@/app/hooks/use-page-meta'
import { useI18n } from '@/app/i18n/i18n'
import { itemCost, presetFor, quote, type Selection } from '@/app/services/stream-pack'
import { ArrowIcon } from '@/views/components/ui/arrow-icon'

// Tungsten's no-break space glyph is ~25em wide, so swap the NBSP toLocaleString inserts for a plain space
const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0 }).replace(/ /g, ' ')

// Light, brushed-silver theme taken from the BannerSixxDMs artwork, to set this page apart from the dark site
const METAL = 'border border-[#d6d6d6] bg-[linear-gradient(145deg,#ffffff,#e2e2e2)]'
const SECTION_TITLE = 'text-2xl font-semibold tracking-tight text-ink'

function Stepper({ value, max, removeLabel, addLabel, onChange }: { value: number, max: number, removeLabel: string, addLabel: string, onChange: (n: number) => void }) {
  const step = (d: number) => onChange(Math.min(max, Math.max(0, value + d)))
  const btn = 'grid size-8 place-items-center rounded-full text-lg text-ink transition-colors hover:bg-ink/8 disabled:opacity-25'
  return (
    <div className="flex items-center gap-1 rounded-full border border-[#d6d6d6] bg-[#f1f1f1] p-1">
      <button type="button" aria-label={removeLabel} disabled={value <= 0} onClick={() => step(-1)} className={btn}>−</button>
      <span className="w-6 text-center font-mono text-sm text-ink tabular-nums">{value}</span>
      <button type="button" aria-label={addLabel} disabled={value >= max} onClick={() => step(1)} className={btn}>+</button>
    </div>
  )
}

export function StreamerPage() {
  const { t } = useI18n()
  const s = t.streamer
  const svc = (id: string) => s.services[id as keyof typeof s.services]
  usePageMeta({ title: s.metaTitle, description: s.metaDescription })

  const [qty, setQty] = useState<Selection>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [channel, setChannel] = useState('')
  const [handle, setHandle] = useState('')
  const [contact, setContact] = useState('')
  const cleanHandle = handle.trim().replace(/^@+/, '')
  const validContact = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.trim())
  const [triedSend, setTriedSend] = useState(false)
  const channelRef = useRef<HTMLInputElement>(null)
  const handleRef = useRef<HTMLInputElement>(null)
  const contactRef = useRef<HTMLInputElement>(null)
  const botRef = useRef<HTMLInputElement>(null)
  const missingChannel = triedSend && channel.trim() === ''
  const missingHandle = triedSend && cleanHandle === ''
  const missingContact = triedSend && !validContact
  const inputClass = (missing: boolean) => `rounded-full border bg-white px-5 py-3 text-ink placeholder:text-stone/60 transition-colors focus:outline-none ${missing ? 'border-ink ring-4 ring-yellow' : 'border-[#d6d6d6] focus:border-ink'}`

  const q = useMemo(() => quote(qty), [qty])
  const selectedCount = SERVICES.reduce((n, item) => n + (qty[item.id] ? 1 : 0), 0)
  const planQty = (id: string) => q.plan?.includes[id] ?? 0

  const reset = () => setQty({})
  // clicking the plan the selection is already priced on clears everything
  const applyPlan = (i: number) => (q.plan === PLANS[i] ? reset() : setQty(presetFor(PLANS[i])))
  const setItem = (id: string, next: number) => setQty({ ...qty, [id]: next })

  const full = PLANS[2].price
  const summary = q.total === 0
    ? s.summaryEmpty
    : q.plan ? s.summaryPlan(q.plan.name, q.extras ? brl(q.extras) : null) : s.summaryALaCarte

  // what one line costs: units covered by the plan are included, the rest is charged on top
  const lineLabel = (id: string, n: number) => {
    const item = SERVICES.find(i => i.id === id)!
    const included = Math.min(n, planQty(id))
    if (n === 0) return null
    if (included === n) return s.included
    return `${included ? '+' : ''}${brl(itemCost(item, n - included))}`
  }

  const order = () => {
    const lines = SERVICES.filter(item => qty[item.id]).map(item => `- ${svc(item.id).name} (x${qty[item.id]}) — ${lineLabel(item.id, qty[item.id])}`)
    const pricing = q.plan
      ? `${s.email.plan} ${q.plan.name}: ${brl(q.plan.price)}${q.extras ? `\n${s.email.extras}: ${brl(q.extras)}` : ''}\n`
      : ''
    const subject = `Stream Pack — ${channel.trim()} (@${cleanHandle}) — ${brl(q.total)}`
    const body = `${s.email.greeting}\n\n${s.email.channel}: ${channel.trim()}\n@: @${cleanHandle}\n\n${s.email.built}\n${lines.join('\n')}\n\n${pricing}${s.email.total}: ${brl(q.total)}`
    return { subject, body }
  }

  // the site posts the order to Web3Forms, which mails it to SITE.email, so the visitor needs no mail app
  const sendOrder = async () => {
    if (status === 'sending' || status === 'sent' || !q.total) return
    const empty = channel.trim() === '' ? channelRef.current : cleanHandle === '' ? handleRef.current : !validContact ? contactRef.current : null
    if (empty) {
      setTriedSend(true)
      empty.scrollIntoView({ behavior: 'smooth', block: 'center' })
      empty.focus({ preventScroll: true })
      return
    }
    const { subject, body } = order()
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: SITE.web3formsKey,
          subject,
          from_name: `${channel.trim()} (@${cleanHandle})`,
          email: contact.trim(),
          message: `${body}\n\n${s.email.contact}: ${contact.trim()}`,
          ...(botRef.current?.checked ? { botcheck: true } : {}),
        }),
      })
      const data = await res.json().catch(() => null)
      if (!res.ok || !data?.success) throw new Error(data?.message ?? res.statusText)
      setStatus('sent')
      // anti-flood: one order per 15s
      setTimeout(() => setStatus('idle'), 15000)
    }
    catch {
      setStatus('error')
    }
  }

  return (
    <div className="bg-[#f1f1f1] text-ink">
      <main className="page pt-32 pb-40 md:pt-40">
        <Link to="/orcamentos" className="group mb-8 inline-flex items-center gap-2 text-sm text-stone transition-colors hover:text-ink">
          <ArrowIcon className="-rotate-135 transition-transform duration-300 group-hover:-translate-x-1" />
          {s.back}
        </Link>

        <header className="mb-16">
          <img
            className="mb-10 w-full"
            src="/assets/img/streamer-banner.jpg"
            alt={s.bannerAlt}
            width={1360}
            height={480}
            fetchPriority="high"
          />
          <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <div>
              <p className="mb-5 text-sm text-stone">{s.eyebrow}</p>
              <h1 className="heading heading-lg">{s.title[0]}<br />{s.title[1]}</h1>
            </div>
            <p className="max-w-md text-lg leading-relaxed text-stone">{s.lead(MAX_QTY)}</p>
          </div>
        </header>

        <section aria-labelledby="planos-title" className="mb-16">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="planos-title" className={SECTION_TITLE}>{s.plansTitle}</h2>
            <p className="text-sm text-stone">{s.plansHint}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {PLANS.map((plan, i) => {
              const active = q.plan === plan
              const text = s.plans[plan.name]
              return (
                <button
                  key={plan.name}
                  type="button"
                  onClick={() => applyPlan(i)}
                  aria-pressed={active}
                  className={`flex flex-col items-start rounded-(--radius-tile) p-6 text-left text-ink transition-colors ${active ? 'border border-yellow bg-yellow' : `${METAL} hover:border-ink/40`}`}
                >
                  <span className="text-sm text-stone">{text.tag}</span>
                  <span className="heading mt-2 text-5xl">{plan.name}</span>
                  <span className="mt-1 text-3xl font-semibold tracking-tight">{brl(plan.price)}</span>
                  <span className={`mt-3 text-sm leading-relaxed ${active ? 'text-ink/75' : 'text-stone'}`}>{text.blurb}</span>
                </button>
              )
            })}
          </div>
        </section>

        <section aria-labelledby="canal-title" className="mb-10">
          <h2 id="canal-title" className={`mb-6 pl-5 ${SECTION_TITLE}`}>{s.channelTitle}</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <label className="flex flex-col gap-2">
              <span className="pl-5 text-sm text-stone">{s.channelName}</span>
              <input
                ref={channelRef}
                aria-invalid={missingChannel}
                value={channel}
                onChange={e => setChannel(e.target.value)}
                maxLength={60}
                placeholder={s.channelPlaceholder}
                className={inputClass(missingChannel)}
              />
              {missingChannel && <span className="pl-5 text-sm font-medium text-ink">{s.missingName}</span>}
            </label>
            <label className="flex flex-col gap-2">
              <span className="pl-5 text-sm text-stone">{s.handle}</span>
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
              {missingHandle && <span className="pl-5 text-sm font-medium text-ink">{s.missingHandle}</span>}
            </label>
            <label className="flex flex-col gap-2">
              <span className="pl-5 text-sm text-stone">{s.contact}</span>
              <input
                ref={contactRef}
                type="email"
                aria-invalid={missingContact}
                value={contact}
                onChange={e => setContact(e.target.value)}
                maxLength={120}
                placeholder="voce@email.com"
                autoComplete="email"
                spellCheck={false}
                className={inputClass(missingContact)}
              />
              {missingContact && <span className="pl-5 text-sm font-medium text-ink">{s.missingContact}</span>}
            </label>
            <input ref={botRef} type="checkbox" name="botcheck" tabIndex={-1} aria-hidden className="hidden" />
          </div>
        </section>

        <div className="sticky top-24 z-20 mb-10 rounded-(--radius-tile) bg-ink/95 p-5 text-white backdrop-blur md:p-6">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-sm text-ash">{summary}, {s.itemCount(selectedCount)}</span>
              <p className="heading text-5xl whitespace-nowrap">{brl(q.total)}</p>
              {q.plan && <p className="mt-1 text-sm text-yellow">{s.savings(brl(q.aLaCarte - q.total))}</p>}
            </div>
            <div className="flex items-center gap-3">
              <button type="button" onClick={reset} className="rounded-full px-4 py-2 text-sm text-ash transition-colors hover:text-white">{s.clear}</button>
              <button
                type="button"
                onClick={sendOrder}
                disabled={!q.total || status === 'sending' || status === 'sent'}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-yellow px-6 text-[15px] font-medium text-ink transition-colors duration-300 hover:bg-yellow-soft disabled:opacity-40"
              >
                {status === 'sending' ? s.sending : status === 'sent' ? s.sent : s.send}
              </button>
            </div>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-yellow transition-[width] duration-300" style={{ width: `${Math.min(100, (q.total / full) * 100)}%` }} />
          </div>
          {(missingChannel || missingHandle || missingContact) && (
            <p role="alert" className="mt-4 flex items-center gap-3 rounded-full border border-yellow/40 bg-yellow/10 py-2 pr-4 pl-2 text-sm">
              <span aria-hidden className="grid size-6 flex-none place-items-center rounded-full bg-yellow font-mono text-xs font-medium text-ink">!</span>
              {s.missingAlert}
            </p>
          )}
          {status === 'error' && (
            <p role="alert" className="mt-4 text-sm text-ash">
              {s.sendError} <a className="text-yellow underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </p>
          )}
        </div>

        <section aria-labelledby="itens-title" className="mb-16">
          <h2 id="itens-title" className={`mb-6 ${SECTION_TITLE}`}>{s.itemsTitle}</h2>
          <div className="grid gap-8">
            {SERVICE_GROUPS.map(group => (
              <div key={group.id}>
                <h3 className="mb-3 text-sm font-medium text-stone">{s.groups[group.id]}</h3>
                <ul className="divide-y divide-[#e3e3e3] overflow-hidden rounded-(--radius-media) border border-[#d6d6d6] bg-white">
                  {group.items.map(item => {
                    const n = qty[item.id] ?? 0
                    const line = lineLabel(item.id, n)
                    const { name, spec } = svc(item.id)
                    return (
                      <li key={item.id} className={`flex flex-wrap items-center gap-4 px-4 py-4 transition-colors md:px-6 ${n ? 'bg-yellow/25' : ''}`}>
                        <div className="min-w-0 flex-1">
                          <p className="font-medium">{name}</p>
                          <p className="text-sm text-stone">{spec}</p>
                          <p className="text-sm text-stone">
                            {s.perUnit(brl(item.unit), item.pack ? { size: item.pack.size, price: brl(item.pack.price) } : null)}
                          </p>
                        </div>
                        {line && <span className={`text-sm font-medium ${line.includes('R$') ? 'font-mono tabular-nums' : 'text-stone'}`}>{line}</span>}
                        <Stepper value={n} max={MAX_QTY} removeLabel={s.removeOne(name)} addLabel={s.addOne(name)} onChange={v => setItem(item.id, v)} />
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
            <h2 id="brindes-title" className={`mb-5 ${SECTION_TITLE}`}>{s.giftsTitle}</h2>
            <ul className="grid gap-3">
              {s.gifts.map(gift => (
                <li key={gift.name} className="flex items-start gap-3">
                  <span aria-hidden className="mt-1.5 size-2.5 flex-none rounded-full bg-yellow ring-1 ring-ink/20" />
                  <span><span className="font-medium">{gift.name}</span> <span className="text-stone">— {gift.spec}</span></span>
                </li>
              ))}
            </ul>
          </div>
          <div className="p-2 md:p-4">
            <h2 className={`mb-5 ${SECTION_TITLE}`}>{s.termsTitle}</h2>
            <ul className="grid gap-3 text-sm leading-relaxed text-stone">
              {s.terms.map(term => <li key={term}>{term}</li>)}
            </ul>
          </div>
        </section>
      </main>
    </div>
  )
}
