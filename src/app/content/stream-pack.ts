// Stream Pack price table (Twitch & Kick), as defined by Sixx Co.
export const MAX_QTY = 10

export interface StreamItem {
  id: string
  name: string
  spec: string
  unit: number
  pack?: { size: number, price: number } // discounted price for exactly `size` units
}

export interface ServiceGroup {
  title: string
  items: StreamItem[]
}

export interface StreamPlan {
  name: string
  tag: string
  price: number
  blurb: string
  includes: Record<string, number>
}

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    title: 'Identidade visual e banners',
    items: [
      { id: 'identity', name: 'Identidade visual', spec: 'Isotipo, logotipo e imagotipo — PNG/SVG', unit: 220 },
      { id: 'banner', name: 'Banner de perfil', spec: 'Twitch ou Kick — PNG', unit: 80 },
      { id: 'logo-animated', name: 'Logo animado', spec: '1 animação — MP4/GIF', unit: 130 },
      { id: 'offline', name: 'Tela offline', spec: 'Estática — PNG', unit: 60 },
      { id: 'background', name: 'Background de stream', spec: 'Wallpaper personalizado — PNG', unit: 100 },
    ],
  },
  {
    title: 'Overlays e elementos de transmissão',
    items: [
      { id: 'overlay-gameplay', name: 'Overlay de gameplay', spec: 'Layout estático — PNG', unit: 100 },
      { id: 'overlay-chatting', name: 'Overlay Just Chatting', spec: 'Layout estático — PNG', unit: 100 },
      { id: 'webcam', name: 'Moldura de webcam', spec: 'Estática — PNG', unit: 80 },
      { id: 'webcam-animated', name: 'Moldura de webcam animada', spec: 'Motion — WEBM/MOV', unit: 120 },
      { id: 'social', name: 'Overlay de redes sociais', spec: 'Estático — PNG', unit: 50, pack: { size: 3, price: 120 } },
      { id: 'social-animated', name: 'Overlay de redes sociais animado', spec: 'Motion — WEBM/MOV', unit: 80 },
    ],
  },
  {
    title: 'Motion design e animações',
    items: [
      { id: 'alert', name: 'Alerta animado', spec: 'Follow, sub, donate ou raid — MP4/WEBM', unit: 60, pack: { size: 4, price: 200 } },
      { id: 'screen-animated', name: 'Tela de transmissão animada', spec: 'Starting, BRB ou ending — MP4', unit: 80, pack: { size: 3, price: 210 } },
      { id: 'stinger', name: 'Stinger transition', spec: 'Transição animada com transparência — WEBM/MOV', unit: 100 },
    ],
  },
  {
    title: 'Painéis, emotes e badges',
    items: [
      { id: 'panel', name: 'Painel de perfil', spec: 'Sobre, regras, setup ou redes — PNG', unit: 25, pack: { size: 5, price: 100 } },
      { id: 'emote', name: 'Emote personalizado', spec: 'Estático — PNG', unit: 25, pack: { size: 5, price: 100 } },
      { id: 'badge', name: 'Badge de inscrito', spec: 'Estática — PNG', unit: 20, pack: { size: 5, price: 80 } },
    ],
  },
]

export const SERVICES = SERVICE_GROUPS.flatMap(g => g.items)

const STARTER = { 'identity': 1, 'banner': 1, 'overlay-gameplay': 1, 'offline': 1 }
const PRO = { ...STARTER, 'logo-animated': 1, 'screen-animated': 3, 'panel': 5, 'webcam': 1 }
// "layouts adicionais" of the Full plan: Just Chatting overlay, social overlay and stream background
const FULL = { ...PRO, 'alert': 4, 'emote': 5, 'badge': 5, 'stinger': 1, 'overlay-chatting': 1, 'social': 1, 'background': 1 }

export const PLANS: StreamPlan[] = [
  { name: 'STARTER', tag: 'Essencial', price: 350, blurb: 'Identidade visual, 1 banner, 1 overlay de gameplay e 1 tela offline.', includes: STARTER },
  { name: 'PRO', tag: 'Mais escolhido', price: 650, blurb: 'Starter + logo animado, 3 telas animadas, 5 painéis e 1 moldura de webcam.', includes: PRO },
  { name: 'FULL', tag: 'Experiência completa', price: 990, blurb: 'Pro + 4 alertas animados, 5 emotes, 5 badges, stinger e layouts adicionais.', includes: FULL },
]

export const GIFTS = [
  { name: 'Variação de cores do logotipo', spec: 'PNG' },
  { name: 'Ícone de perfil', spec: 'PNG' },
  { name: 'Versões transparentes dos elementos', spec: 'PNG' },
  { name: 'Adaptação para Twitch e Kick', spec: 'Dimensões certas para cada plataforma' },
]

export const TERMS = [
  'Unidade é uma peça individual: três overlays separados são três unidades.',
  'Pack é a quantidade exata da tabela, com desconto sobre o avulso. O desconto entra sozinho quando você chega na quantidade do pack.',
  'Um único overlay com Instagram, Discord e QR Code juntos conta como uma unidade. Três overlays independentes contam como três unidades ou o pack.',
  'PNG é material estático. MP4/GIF é animação convencional. WEBM/MOV é para animações com transparência, quando tecnicamente adequado.',
  'Mudanças de conceito, complexidade elevada e animações adicionais podem exigir orçamento específico.',
  'Os valores dos planos são promocionais e podem ser ajustados conforme o escopo.',
]
