export type Print = 'solid' | 'stripe' | 'dots' | 'gingham' | 'floral'

/** How a design is coloured: main fabric colour + print, and a trim colour (cord, lining, zip…). */
export interface Look {
  colour: string
  print: Print
  trim: string
}

export const C = {
  Terracotta: '#c8664a',
  Rust: '#9c4a2f',
  Blush: '#e8a5a5',
  Mustard: '#dca543',
  Cream: '#efe6d4',
  Sage: '#8fa98b',
  Forest: '#3f6b52',
  Teal: '#2f7f86',
  Sky: '#8db8d8',
  Navy: '#2c3e63',
  Lilac: '#a993c4',
  Charcoal: '#3d3d42',
} as const

export const PALETTE = Object.entries(C).map(([name, hex]) => ({ name, hex }))

export const PRINTS: { id: Print; label: string }[] = [
  { id: 'solid', label: 'Plain' },
  { id: 'stripe', label: 'Stripe' },
  { id: 'dots', label: 'Spot' },
  { id: 'gingham', label: 'Gingham' },
  { id: 'floral', label: 'Floral' },
]

const parse = (hex: string) => {
  const h = hex.replace('#', '')
  const n = parseInt(h.length === 3 ? h.replace(/./g, '$&$&') : h, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

/** Blend colour a towards colour b by t (0–1). */
export function mix(a: string, b: string, t: number): string {
  const x = parse(a)
  const y = parse(b)
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('')
}

/** Perceived brightness, 0 (black) – 1 (white). */
export function luminance(hex: string): number {
  const [r, g, b] = parse(hex)
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255
}

export const colourName = (hex: string) =>
  PALETTE.find((p) => p.hex.toLowerCase() === hex.toLowerCase())?.name ?? 'Custom'
