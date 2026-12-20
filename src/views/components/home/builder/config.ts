export type ColorRole = 'bg' | 'accent' | 'fg'

export interface BuilderConfig {
  name: string // empty = show the translated default brand name
  colors: Record<ColorRole, string>
  logoSize: number
  titleScale: number
  radius: number
  speed: number
}

export const DEFAULT_CONFIG: BuilderConfig = {
  name: '',
  colors: { bg: '#1c1c1c', accent: '#f4f854', fg: '#ffffff' },
  logoSize: 55,
  titleScale: 1,
  radius: 20,
  speed: 1,
}

// Labels for roles, presets and tracks are in the i18n dictionaries (`builder`).
export const COLOR_ROLES: ColorRole[] = ['bg', 'accent', 'fg']

export const PRESETS: Record<ColorRole, string>[] = [
  { bg: '#1c1c1c', accent: '#f4f854', fg: '#ffffff' },
  { bg: '#f4f854', accent: '#1c1c1c', fg: '#1c1c1c' },
  { bg: '#f4f4f0', accent: '#ff5a36', fg: '#1c1c1c' },
  { bg: '#0f2a44', accent: '#5ee0c8', fg: '#ffffff' },
  { bg: '#2b1740', accent: '#ff9bd2', fg: '#ffffff' },
]

export const TRACKS = [
  { id: 'logo', from: 0.06, to: 0.46, keys: [0.06, 0.46] },
  { id: 'title', from: 0.28, to: 0.78, keys: [0.28, 0.52, 0.78] },
  { id: 'cards', from: 0.6, to: 1, keys: [0.6, 0.7, 0.8] },
] as const

export const BASE_DURATION_MS = 4000

export const slugify = (value: string) =>
  value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '')
