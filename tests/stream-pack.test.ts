import assert from 'node:assert/strict'
import { test } from 'node:test'
import { MAX_QTY, PLANS, SERVICES } from '../src/app/content/stream-pack.ts'
import { itemCost, presetFor, quote } from '../src/app/services/stream-pack.ts'

const item = (id: string) => SERVICES.find(s => s.id === id)!

test('pack entra sozinho ao completar a quantidade, o resto é avulso', () => {
  assert.equal(itemCost(item('emote'), 4), 100) // 4 × 25, ainda sem pack
  assert.equal(itemCost(item('emote'), 5), 100) // pack de 5
  assert.equal(itemCost(item('emote'), 7), 150) // pack + 2 × 25
  assert.equal(itemCost(item('alert'), 4), 200)
  assert.equal(itemCost(item('identity'), 2), 440) // sem pack
})

test('cada preset de plano custa o preço promocional do plano', () => {
  PLANS.forEach(plan => {
    const q = quote(presetFor(plan))
    assert.equal(q.total, plan.price)
    assert.equal(q.plan?.name, plan.name)
    assert.ok(q.aLaCarte > plan.price, `${plan.name} deve sair mais barato que o avulso`)
  })
})

test('unidades além do plano são cobradas como extras', () => {
  const pro = PLANS[1]
  const q = quote({ ...presetFor(pro), stinger: 1, emote: 5 })
  assert.equal(q.plan?.name, 'PRO')
  assert.equal(q.extras, 100 + 100)
  assert.equal(q.total, pro.price + 200)
})

test('sem cobrir um plano, soma avulsa', () => {
  const q = quote({ banner: 1, alert: 2 })
  assert.equal(q.plan, undefined)
  assert.equal(q.total, 80 + 120)
  assert.equal(quote({}).total, 0)
})

test('as quantidades de todos os planos cabem no limite por item', () => {
  PLANS.forEach(plan => Object.values(plan.includes).forEach(q => assert.ok(q <= MAX_QTY)))
  PLANS.forEach(plan => Object.keys(plan.includes).forEach(id => assert.ok(SERVICES.some(s => s.id === id), id)))
})
