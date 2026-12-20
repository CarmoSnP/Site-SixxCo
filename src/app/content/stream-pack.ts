// Prototype data for the Streamer pack builder, from abaStreamerSixx/SIXX_Stream_Pack_Editor.html.
// `unit` prices are set so each plan column sums exactly to its price (350 / 650 / 990).
// Any item can go up to MAX_QTY; units beyond a plan are simply charged at `unit`.
export const MAX_QTY = 10

export interface StreamPlan {
  name: string
  tag: string
  price: number
  blurb: string
}

export const PLANS: StreamPlan[] = [
  { name: 'STARTER', tag: 'Essencial', price: 350, blurb: 'A base visual para começar suas transmissões com identidade.' },
  { name: 'PRO', tag: 'Mais escolhido', price: 650, blurb: 'Mais movimento, mais presença e uma experiência profissional.' },
  { name: 'FULL', tag: 'Experiência completa', price: 990, blurb: 'Identidade completa, motion, interação e conteúdo exclusivo.' },
]

export interface StreamItem {
  id: number
  name: string
  unit: number
  qty: [number, number, number] // quantidade incluída em STARTER, PRO, FULL
}

export const SERVICES: StreamItem[] = [
  { id: 1, name: 'Identidade visual', unit: 140, qty: [1, 1, 1] },
  { id: 2, name: 'Banner de perfil', unit: 50, qty: [1, 1, 2] },
  { id: 3, name: 'Overlay de gameplay', unit: 90, qty: [1, 1, 2] },
  { id: 4, name: 'Tela offline', unit: 70, qty: [1, 1, 1] },
  { id: 5, name: 'Logo animado', unit: 120, qty: [0, 1, 1] },
  { id: 6, name: 'Telas de transmissão (Starting / BRB / Ending)', unit: 20, qty: [0, 3, 3] },
  { id: 7, name: 'Painéis de perfil', unit: 14, qty: [0, 5, 5] },
  { id: 8, name: 'Moldura de webcam', unit: 50, qty: [0, 1, 1] },
  { id: 9, name: 'Alertas animados', unit: 10, qty: [0, 0, 4] },
  { id: 10, name: 'Overlay Just Chatting', unit: 30, qty: [0, 0, 1] },
  { id: 11, name: 'Overlay de redes sociais', unit: 25, qty: [0, 0, 1] },
  { id: 12, name: 'Emotes personalizados', unit: 5, qty: [0, 0, 5] },
  { id: 13, name: 'Badges de inscritos', unit: 4, qty: [0, 0, 5] },
  { id: 14, name: 'Stinger Transition', unit: 35, qty: [0, 0, 1] },
  { id: 15, name: 'Background de stream', unit: 25, qty: [0, 0, 1] },
]

export type Selection = Record<number, number>

export function presetFor(planIndex: number): Selection {
  return Object.fromEntries(SERVICES.map(s => [s.id, s.qty[planIndex]]))
}

export function packTotal(selection: Selection): number {
  return SERVICES.reduce((sum, s) => sum + s.unit * (selection[s.id] ?? 0), 0)
}
