import assert from 'node:assert/strict'
import { test } from 'node:test'
import { MAX_QTY, PLANS, SERVICES, packTotal, presetFor } from '../src/app/content/stream-pack.ts'

test('cada preset de plano soma exatamente o preço do plano', () => {
  PLANS.forEach((plan, i) => assert.equal(packTotal(presetFor(i)), plan.price))
})

test('as quantidades de todos os planos cabem no limite por item', () => {
  SERVICES.forEach(s => s.qty.forEach(q => assert.ok(q <= MAX_QTY, `${s.name}: ${q} > ${MAX_QTY}`)))
})

test('unidades além do plano são cobradas pelo preço unitário', () => {
  const full = presetFor(2)
  const extra = { ...full, 12: MAX_QTY }
  assert.equal(packTotal(extra), PLANS[2].price + (MAX_QTY - full[12]) * 5)
})
