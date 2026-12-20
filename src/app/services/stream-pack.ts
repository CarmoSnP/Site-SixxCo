// relative .ts import (not '@/') so node --test can load this module too
import { PLANS, SERVICES, type StreamItem, type StreamPlan } from '../content/stream-pack.ts'

export type Selection = Record<string, number>

export interface Quote {
  total: number
  aLaCarte: number // same selection bought item by item
  plan?: StreamPlan // plan used as the base, when it is the cheapest option
  extras: number // what is paid on top of the plan
}

// Units cost the unit price; every full pack of units costs the pack price instead.
export function itemCost(item: StreamItem, units: number): number {
  if (units <= 0) return 0
  if (!item.pack) return units * item.unit
  return Math.floor(units / item.pack.size) * item.pack.price + (units % item.pack.size) * item.unit
}

export const presetFor = (plan: StreamPlan): Selection => ({ ...plan.includes })

const sumCost = (units: (item: StreamItem) => number) => SERVICES.reduce((sum, item) => sum + itemCost(item, units(item)), 0)

// Cheapest price for a selection: item by item, or a plan it fully covers plus the extra units.
export function quote(selection: Selection): Quote {
  const qty = (item: StreamItem) => selection[item.id] ?? 0
  const aLaCarte = sumCost(qty)
  let best: Quote = { total: aLaCarte, aLaCarte, extras: 0 }
  for (const plan of PLANS) {
    const base = (item: StreamItem) => plan.includes[item.id] ?? 0
    if (SERVICES.some(item => qty(item) < base(item))) continue
    const extras = sumCost(item => qty(item) - base(item))
    if (plan.price + extras < best.total) best = { total: plan.price + extras, aLaCarte, plan, extras }
  }
  return best
}
