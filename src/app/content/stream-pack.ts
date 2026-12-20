// Stream Pack price table (Twitch & Kick), as defined by Sixx Co.
// Names, specs, plan tags, gifts and terms are in the i18n dictionaries under `streamer`.
export const MAX_QTY = 10

export interface StreamItem {
  id: string
  unit: number
  pack?: { size: number, price: number } // discounted price for exactly `size` units
}

export interface ServiceGroup {
  id: 'identity' | 'overlays' | 'motion' | 'panels'
  items: StreamItem[]
}

export interface StreamPlan {
  name: 'STARTER' | 'PRO' | 'FULL'
  price: number
  includes: Record<string, number>
}

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: 'identity',
    items: [
      { id: 'identity', unit: 220 },
      { id: 'banner', unit: 80 },
      { id: 'logo-animated', unit: 130 },
      { id: 'offline', unit: 60 },
      { id: 'background', unit: 100 },
    ],
  },
  {
    id: 'overlays',
    items: [
      { id: 'overlay-gameplay', unit: 100 },
      { id: 'overlay-chatting', unit: 100 },
      { id: 'webcam', unit: 80 },
      { id: 'webcam-animated', unit: 120 },
      { id: 'social', unit: 50, pack: { size: 3, price: 120 } },
      { id: 'social-animated', unit: 80 },
    ],
  },
  {
    id: 'motion',
    items: [
      { id: 'alert', unit: 60, pack: { size: 4, price: 200 } },
      { id: 'screen-animated', unit: 80, pack: { size: 3, price: 210 } },
      { id: 'stinger', unit: 100 },
    ],
  },
  {
    id: 'panels',
    items: [
      { id: 'panel', unit: 25, pack: { size: 5, price: 100 } },
      { id: 'emote', unit: 25, pack: { size: 5, price: 100 } },
      { id: 'badge', unit: 20, pack: { size: 5, price: 80 } },
    ],
  },
]

export const SERVICES = SERVICE_GROUPS.flatMap(g => g.items)

const STARTER = { 'identity': 1, 'banner': 1, 'overlay-gameplay': 1, 'offline': 1 }
const PRO = { ...STARTER, 'logo-animated': 1, 'screen-animated': 3, 'panel': 5, 'webcam': 1 }
// "layouts adicionais" of the Full plan: Just Chatting overlay, social overlay and stream background
const FULL = { ...PRO, 'alert': 4, 'emote': 5, 'badge': 5, 'stinger': 1, 'overlay-chatting': 1, 'social': 1, 'background': 1 }

export const PLANS: StreamPlan[] = [
  { name: 'STARTER', price: 350, includes: STARTER },
  { name: 'PRO', price: 650, includes: PRO },
  { name: 'FULL', price: 990, includes: FULL },
]
