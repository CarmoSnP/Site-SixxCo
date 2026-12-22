import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PLANS } from '../src/app/content/stream-pack.ts'
import { orderPayload, type OrderClient } from '../src/app/services/stream-order.ts'
import { presetFor } from '../src/app/services/stream-pack.ts'

const client: OrderClient = {
  name: 'Ana', email: 'ana@exemplo.com', channel: 'Canal', handle: 'canal', platform: 2, contact: '',
  colors: 'roxo', content: '', refs: '', deadline: '', notes: '', lang: 'en', botcheck: false,
}

test('e-mail separa o que o plano inclui dos extras cobrados', () => {
  const p = orderPayload({ ...presetFor(PLANS[0]), emote: 2 }, client) as Record<string, unknown>
  assert.equal(p['TOTAL ESTIMADO'], 'R$ 400 = Plano STARTER R$ 350 + extras R$ 50')
  assert.equal(p['Extras, cobrados à parte'], '• 2x Emote personalizado: R$ 50')
  assert.match(String(p['Incluso no plano STARTER']), /• 1x Identidade visual/)
  assert.equal(p['Canal'], 'Canal (@canal), Twitch e Kick')
  assert.equal(p['Briefing'], '• Cores e estilo: roxo')
  assert.equal('WhatsApp ou Discord' in p, false)
  assert.equal('botcheck' in p, false)
})

test('pedido avulso não cita plano e o honeypot marcado vai junto', () => {
  const p = orderPayload({ emote: 1 }, { ...client, botcheck: true }) as Record<string, unknown>
  assert.equal(p['TOTAL ESTIMADO'], 'R$ 25 em itens avulsos')
  assert.equal(p['Itens do pedido'], '• 1x Emote personalizado: R$ 25')
  assert.equal(p.botcheck, true)
})
