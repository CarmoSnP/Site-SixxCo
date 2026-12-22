import { useEffect, useMemo, useRef, useState, type FormEvent, type InputHTMLAttributes } from 'react'
import { Link } from 'react-router'
import { SITE } from '@/app/config/site'
import { MAX_QTY, PLANS, SERVICES, SERVICE_GROUPS } from '@/app/content/stream-pack'
import { usePageMeta } from '@/app/hooks/use-page-meta'
import { useReducedMotion } from '@/app/hooks/use-reduced-motion'
import { useI18n } from '@/app/i18n/i18n'
import { orderPayload, sendOrder } from '@/app/services/stream-order'
import { itemCost, presetFor, quote, type Selection } from '@/app/services/stream-pack'
import { ArrowIcon } from '@/views/components/ui/arrow-icon'

// Tungsten's no-break space glyph is ~25em wide, so swap the NBSP toLocaleString inserts for a plain space
const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0 }).replace(/ /g, ' ')

// Light, brushed-silver theme taken from the BannerSixxDMs artwork, to set this page apart from the dark site
const METAL = 'border border-[#d6d6d6] bg-[linear-gradient(145deg,#ffffff,#e2e2e2)]'
const SECTION_TITLE = 'text-2xl font-semibold tracking-tight text-ink'
const INPUT = 'w-full rounded-full border border-transparent bg-white px-5 py-3 text-ink placeholder:text-stone/85 focus:border-ink focus:shadow-[0_0_0_1px_var(--color-ink)] focus:outline-none aria-invalid:border-ink aria-invalid:shadow-[0_0_0_1px_var(--color-ink)]'
const BLACK_BUTTON = 'inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-6 text-[15px] font-medium text-white transition-colors duration-300 hover:bg-[#000] disabled:opacity-40'
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const EMPTY_FIELDS = { name: '', email: '', channel: '', handle: '', platform: 0, contact: '', colors: '', content: '', refs: '', deadline: '', notes: '' }
type Fields = typeof EMPTY_FIELDS
type TextField = Exclude<keyof Fields, 'platform'>
type Notice = 'check' | 'empty' | 'sending' | 'error' | null

function Stepper({ value, max, removeLabel, addLabel, onChange }: { value: number, max: number, removeLabel: string, addLabel: string, onChange: (n: number) => void }) {
  const step = (d: number) => onChange(Math.min(max, Math.max(0, value + d)))
  const btn = 'grid size-9 place-items-center rounded-full text-lg text-ink transition-colors hover:bg-ink/8 disabled:opacity-25'
  return (
    <div className="flex items-center gap-1 rounded-full border border-[#d6d6d6] bg-[#f1f1f1] p-1">
      <button type="button" aria-label={removeLabel} disabled={value <= 0} onClick={() => step(-1)} className={btn}>−</button>
      <span className="w-6 text-center font-mono text-sm text-ink tabular-nums">{value}</span>
      <button type="button" aria-label={addLabel} disabled={value >= max} onClick={() => step(1)} className={btn}>+</button>
    </div>
  )
}

export function StreamerPage() {
  const { t, lang } = useI18n()
  const s = t.streamer
  const svc = (id: string) => s.services[id as keyof typeof s.services]
  const reduced = useReducedMotion()
  usePageMeta({ title: s.metaTitle, description: s.metaDescription })

  const [qty, setQty] = useState<Selection>({})
  const [fields, setFields] = useState<Fields>(EMPTY_FIELDS)
  const [tried, setTried] = useState(false)
  const [notice, setNotice] = useState<Notice>(null)
  const [done, setDone] = useState(false)
  const botRef = useRef<HTMLInputElement>(null)
  const closeRef = useRef<HTMLElement>(null)
  const formTitleRef = useRef<HTMLHeadingElement>(null)
  const doneTitleRef = useRef<HTMLHeadingElement>(null)
  const plansRef = useRef<HTMLHeadingElement>(null)
  const sending = notice === 'sending'

  const q = useMemo(() => quote(qty), [qty])
  const chosen = SERVICES.filter(item => qty[item.id])
  const planQty = (id: string) => q.plan?.includes[id] ?? 0
  const handle = fields.handle.trim().replace(/^@+/, '')

  const errors: Partial<Record<TextField, string>> = {
    name: fields.name.trim() ? '' : s.form.missingName,
    email: EMAIL.test(fields.email.trim()) ? '' : s.form.missingEmail,
    channel: fields.channel.trim() ? '' : s.missingChannel,
    handle: handle ? '' : s.missingHandle,
  }
  const firstError = (Object.keys(errors) as TextField[]).find(k => errors[k])

  // the summary must match the order being sent; any change after sending starts a new order
  const changeSelection = (next: Selection) => {
    if (sending) return
    setQty(next)
    setDone(false)
    setNotice(null)
  }
  const reset = () => changeSelection({})
  // clicking the plan the selection is already priced on clears everything
  const applyPlan = (i: number) => changeSelection(q.plan === PLANS[i] ? {} : presetFor(PLANS[i]))
  const setItem = (id: string, next: number) => changeSelection({ ...qty, [id]: next })
  const setField = (key: keyof Fields, value: string | number) => setFields(f => ({ ...f, [key]: value }))

  const goTo = (target: HTMLElement | null, focus: HTMLElement | null = target) => {
    target?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
    focus?.focus({ preventScroll: true })
  }

  useEffect(() => {
    if (!done) return
    closeRef.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
    doneTitleRef.current?.focus({ preventScroll: true })
  }, [done, reduced])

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

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (sending) return
    setTried(true)
    if (firstError) {
      setNotice('check')
      document.getElementById(`sp-${firstError}`)?.focus()
      return
    }
    if (!q.total) {
      setNotice('empty')
      return
    }
    setNotice('sending')
    try {
      const trimmed = Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, typeof v === 'string' ? v.trim() : v])) as Fields
      await sendOrder(orderPayload(qty, { ...trimmed, handle, lang, botcheck: !!botRef.current?.checked }))
      setNotice(null)
      setDone(true)
    }
    catch (err) {
      console.error('Stream Pack order failed:', err)
      setNotice('error')
    }
  }

  const again = () => {
    setFields(EMPTY_FIELDS)
    setTried(false)
    changeSelection({})
    goTo(plansRef.current)
  }

  const noticeText = { check: s.form.checkFields, empty: s.form.emptyOrder, sending: s.form.sending, error: s.form.error(SITE.email) }

  const field = (key: TextField, label: string, props: InputHTMLAttributes<HTMLInputElement> = {}) => {
    const error = tried ? errors[key] : ''
    return (
      <div className="flex flex-col gap-2">
        <label htmlFor={`sp-${key}`} className="pl-5 text-sm font-medium">{label}</label>
        <input
          id={`sp-${key}`}
          value={fields[key]}
          onChange={e => setField(key, e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? `sp-${key}-e` : undefined}
          className={INPUT}
          {...props}
        />
        {error && <p id={`sp-${key}-e`} className="pl-5 text-sm font-medium"><span className="font-semibold">! </span>{error}</p>}
      </div>
    )
  }

  const orderLines: [string, string][] = [
    ...(q.plan ? [[s.order.plan(q.plan.name), brl(q.plan.price)] as [string, string]] : []),
    ...chosen.map(item => [`${qty[item.id]}× ${svc(item.id).name}`, lineLabel(item.id, qty[item.id])!] as [string, string]),
  ]

  return (
    <div className="bg-[#f1f1f1] text-ink">
      <main className="page pt-32 pb-24 md:pt-40">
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

        {/* the total bar only sticks while plans and items are on screen, so it never covers the closing form */}
        <div>
        <section aria-labelledby="planos-title" className="mb-10">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <h2 ref={plansRef} tabIndex={-1} id="planos-title" className={`${SECTION_TITLE} scroll-mt-28 focus:outline-none`}>{s.plansTitle}</h2>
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

        <div className="sticky top-24 z-20 mb-10 rounded-[22px] bg-ink px-[18px] pt-3.5 pb-4 text-white sm:rounded-(--radius-tile) sm:px-6 sm:pt-5 sm:pb-6">
          <div className="mb-2.5 grid grid-cols-[1fr_auto] items-center gap-x-2 gap-y-0.5 sm:mb-4 sm:flex sm:flex-wrap sm:items-end sm:justify-between sm:gap-4">
            <div aria-live="polite" className="contents sm:block">
              <span className="col-span-2 text-[13px] text-ash sm:text-sm">{summary}, {s.itemCount(chosen.length)}</span>
              <p className="heading text-[40px] whitespace-nowrap sm:text-5xl">{brl(q.total)}</p>
              {q.plan && <p className="order-3 col-span-2 text-[13px] text-yellow sm:mt-1 sm:text-sm">{s.savings(brl(q.aLaCarte - q.total))}</p>}
            </div>
            <div className="flex items-center sm:gap-3">
              <button type="button" onClick={reset} className="rounded-full px-2.5 py-3 text-sm text-ash transition-colors hover:text-white sm:px-4">{s.clear}</button>
              <button
                type="button"
                onClick={() => goTo(closeRef.current, done ? doneTitleRef.current : formTitleRef.current)}
                disabled={!q.total}
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-yellow px-[18px] text-[15px] font-medium whitespace-nowrap text-ink transition-colors duration-300 hover:bg-yellow-soft disabled:opacity-40 sm:min-h-12 sm:px-6"
              >
                {s.review}
              </button>
            </div>
          </div>
          <div aria-hidden className="h-2 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-yellow transition-[width] duration-300" style={{ width: `${Math.min(100, (q.total / full) * 100)}%` }} />
          </div>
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
                      <li key={item.id} className={`flex flex-wrap items-center gap-x-4 gap-y-2.5 px-4 py-4 transition-colors md:flex-nowrap md:px-6 ${n ? 'bg-yellow-soft' : ''}`}>
                        <div className="min-w-0 basis-full md:flex-1 md:basis-auto">
                          <p className="font-medium">{name}</p>
                          <p className="text-sm text-stone">{spec}</p>
                          <p className="text-sm text-stone">
                            {s.perUnit(brl(item.unit), item.pack ? { size: item.pack.size, price: brl(item.pack.price) } : null)}
                          </p>
                        </div>
                        <Stepper value={n} max={MAX_QTY} removeLabel={s.removeOne(name)} addLabel={s.addOne(name)} onChange={v => setItem(item.id, v)} />
                        {line && <span className={`text-sm font-medium whitespace-nowrap md:order-first md:ml-auto ${line.includes('R$') ? 'font-mono tabular-nums' : 'text-stone'}`}>{line}</span>}
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
        </section>
        </div>

        <section aria-labelledby="brindes-title" className="grid gap-8 md:grid-cols-2">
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

        {/* closing block: the yellow panel with a black cut-out, same language as "Bora criar junto?" */}
        <section
          ref={closeRef}
          aria-labelledby="sp-fechar-t"
          className="mt-20 grid scroll-mt-24 gap-8 rounded-(--radius-tile) bg-yellow p-3 lg:grid-cols-[1.2fr_1fr] [&_:focus-visible]:outline-ink"
        >
          <div className="px-3 pt-6 pb-3 md:pt-9 md:pr-3 md:pb-7 md:pl-9">
            {done
              ? (
                <div>
                  <h2 ref={doneTitleRef} tabIndex={-1} className="heading mb-8 text-[clamp(52px,6vw,84px)] focus:outline-none">{s.form.doneTitle}</h2>
                  <p className="max-w-md text-lg">{s.form.done(fields.channel.trim(), fields.email.trim())}</p>
                  <button type="button" onClick={again} className={`${BLACK_BUTTON} mt-7`}>{s.form.again}</button>
                </div>
              )
              : (
                <form noValidate onSubmit={submit}>
                  <h2 ref={formTitleRef} id="sp-fechar-t" tabIndex={-1} className="heading mb-8 text-[clamp(52px,6vw,84px)] focus:outline-none">{s.form.title}</h2>
                  <div className="grid gap-x-4 gap-y-5 md:grid-cols-2">
                    {field('name', s.form.name, { autoComplete: 'name', maxLength: 80 })}
                    {field('email', s.form.email, { type: 'email', autoComplete: 'email', maxLength: 120, spellCheck: false })}
                    {field('channel', s.channelName, { maxLength: 60, placeholder: s.channelPlaceholder })}
                    {field('handle', s.handle, { maxLength: 40, placeholder: '@seucanal', autoCapitalize: 'none', spellCheck: false })}
                    <fieldset className="flex min-w-0 flex-col gap-2">
                      <legend className="pl-5 text-sm font-medium">{s.form.platform}</legend>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {s.form.platforms.map((label, i) => (
                          <label key={label} className="relative">
                            <input
                              type="radio"
                              name="platform"
                              checked={fields.platform === i}
                              onChange={() => setField('platform', i)}
                              className="peer absolute inset-0 m-0 size-full cursor-pointer opacity-0"
                            />
                            <span className="block rounded-full bg-white px-5 py-3 peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-ink">{label}</span>
                          </label>
                        ))}
                      </div>
                    </fieldset>
                    {field('contact', s.form.contact, { maxLength: 80 })}
                  </div>

                  <details className="mt-6 border-t border-ink/20">
                    <summary className="cursor-pointer px-5 pt-[18px] font-medium">
                      {s.form.brief}
                      <span className="ml-1.5 text-sm font-normal">{s.form.briefHint}</span>
                    </summary>
                    <div className="mt-5 grid gap-x-4 gap-y-5 md:grid-cols-2">
                      {field('colors', s.form.colors, { maxLength: 200, placeholder: s.form.colorsPlaceholder })}
                      {field('content', s.form.content, { maxLength: 200, placeholder: s.form.contentPlaceholder })}
                      {field('refs', s.form.refs, { maxLength: 500, placeholder: s.form.refsPlaceholder })}
                      {field('deadline', s.form.deadline, { maxLength: 100, placeholder: s.form.deadlinePlaceholder })}
                      <div className="flex flex-col gap-2 md:col-span-2">
                        <label htmlFor="sp-notes" className="pl-5 text-sm font-medium">{s.form.notes}</label>
                        <textarea
                          id="sp-notes"
                          value={fields.notes}
                          onChange={e => setField('notes', e.target.value)}
                          maxLength={1500}
                          className={`${INPUT} block min-h-26 resize-y rounded-3xl`}
                        />
                      </div>
                    </div>
                  </details>

                  <input ref={botRef} type="checkbox" name="botcheck" tabIndex={-1} aria-hidden autoComplete="off" className="hidden" />
                  <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <button type="submit" disabled={sending} className={BLACK_BUTTON}>{s.form.send}</button>
                    <p role="status" className="flex-[1_1_220px] text-sm font-medium">{notice && noticeText[notice]}</p>
                  </div>
                </form>
              )}
          </div>

          <aside aria-labelledby="sp-resumo" className="flex flex-col rounded-[18px] bg-[#000] px-6 py-7 text-white lg:p-9">
            <h3 id="sp-resumo" className="mb-5 text-lg font-semibold">{s.order.title}</h3>
            {orderLines.length === 0
              ? <p className="text-ash">{s.order.empty}</p>
              : (
                <ul>
                  {orderLines.map(([label, value]) => (
                    <li key={label} className="flex justify-between gap-4 border-t border-white/14 py-2.5">
                      <span>{label}</span>
                      <span className="whitespace-nowrap text-ash">{value}</span>
                    </li>
                  ))}
                </ul>
              )}
            <div className="mt-auto pt-8">
              {orderLines.length > 0 && <p className="mb-3">{s.order.gifts(s.gifts.length)}</p>}
              <p className="heading text-[clamp(64px,8vw,84px)] whitespace-nowrap text-yellow">{brl(q.total)}</p>
              <p className="mt-2 text-sm text-ash">{s.order.note}</p>
            </div>
          </aside>
        </section>
      </main>
    </div>
  )
}
