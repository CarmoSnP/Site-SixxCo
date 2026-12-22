// relative .ts imports (not '@/') so node --test can load this module too
import { SITE } from '../config/site.ts'
import { SERVICES } from '../content/stream-pack.ts'
import { pt } from '../i18n/pt.ts'
import { itemCost, quote, type Selection } from './stream-pack.ts'

export interface OrderClient {
  name: string
  email: string
  channel: string
  handle: string
  platform: number
  contact: string
  colors: string
  content: string
  refs: string
  deadline: string
  notes: string
  lang: string
  botcheck: boolean
}

export const PLATFORMS = ['Twitch', 'Kick', 'Twitch e Kick']

const brl = (n: number) => `R$ ${n.toLocaleString('pt-BR')}`
const list = (lines: string[]) => lines.map(line => `• ${line}`).join('\n')

// Web3Forms turns each key into its own block of the email, in object order.
// The email is always in Portuguese: it is read by the Sixx team, whatever language the visitor used.
export function orderPayload(selection: Selection, c: OrderClient) {
  const q = quote(selection)
  const name = (id: string) => pt.streamer.services[id as keyof typeof pt.streamer.services].name
  const lines = SERVICES.filter(item => selection[item.id]).map((item) => {
    const included = Math.min(selection[item.id], q.plan?.includes[item.id] ?? 0)
    return { item, included, charged: selection[item.id] - included }
  })
  const included = lines.filter(l => l.included).map(l => `${l.included}x ${name(l.item.id)}`)
  const charged = lines.filter(l => l.charged).map(l => `${l.charged}x ${name(l.item.id)}: ${brl(itemCost(l.item, l.charged))}`)
  const brief = ([
    ['Cores e estilo', c.colors],
    ['Conteúdo da live', c.content],
    ['Referências', c.refs],
    ['Prazo desejado', c.deadline],
    ['Detalhes', c.notes],
  ] as const).filter(([, text]) => text).map(([label, text]) => `${label}: ${text}`)

  const total = !q.plan
    ? `${brl(q.total)} em itens avulsos`
    : q.extras
      ? `${brl(q.total)} = Plano ${q.plan.name} ${brl(q.plan.price)} + extras ${brl(q.extras)}`
      : `${brl(q.total)} (Plano ${q.plan.name})`

  return {
    access_key: SITE.web3formsKey,
    subject: `Stream Pack: ${c.channel} (@${c.handle}), ${brl(q.total)}`,
    from_name: 'Site Sixx Co.',
    name: c.name,
    email: c.email,
    ...(c.contact ? { 'WhatsApp ou Discord': c.contact } : {}),
    'Canal': `${c.channel} (@${c.handle}), ${PLATFORMS[c.platform]}`,
    'Idioma do site': c.lang,
    'TOTAL ESTIMADO': total,
    ...(charged.length ? { [q.plan ? 'Extras, cobrados à parte' : 'Itens do pedido']: list(charged) } : {}),
    ...(included.length && q.plan ? { [`Incluso no plano ${q.plan.name}`]: list(included) } : {}),
    'Briefing': brief.length ? list(brief) : 'Cliente não preencheu',
    ...(c.botcheck ? { botcheck: true } : {}),
  }
}

export async function sendOrder(payload: ReturnType<typeof orderPayload>) {
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(20000),
  })
  const data = await res.json().catch(() => null)
  if (!res.ok || !data?.success) throw new Error(data?.message ?? `HTTP ${res.status}`)
}
