import assert from 'node:assert/strict'
import { test } from 'node:test'
import { MAX_BUDGET, PLANS, packTotal, presetFor } from '../src/app/content/stream-pack.ts'

test('cada preset de plano soma exatamente o preço do plano', () => {
  PLANS.forEach((plan, i) => assert.equal(packTotal(presetFor(i)), plan.price))
})

test('nenhum preset passa do teto do plano FULL', () => {
  PLANS.forEach((_, i) => assert.ok(packTotal(presetFor(i)) <= MAX_BUDGET))
})
