export type Rgb = [number, number, number]

const INK = '#1c1c1c'
const WHITE = '#ffffff'

export const hexToRgb = (hex: string): Rgb => {
  const value = parseInt(hex.replace('#', ''), 16)
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255]
}

export const rgbToHex = ([r, g, b]: Rgb) =>
  `#${[r, g, b].map(c => Math.round(Math.min(255, Math.max(0, c))).toString(16).padStart(2, '0')).join('')}`

export const isHex = (value: string) => /^#[0-9a-f]{6}$/i.test(value)

const luminance = (hex: string) => {
  const [r, g, b] = hexToRgb(hex).map(c => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export const contrastRatio = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

export const readableOn = (background: string) =>
  contrastRatio(background, INK) >= contrastRatio(background, WHITE) ? INK : WHITE
