import type { Measurements, Pattern } from '../patterns/types'

export const LETTER_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'] as const
export type LetterSize = (typeof LETTER_SIZES)[number]
export type SizeChoice = LetterSize | 'mine'

/**
 * Typical women's body measurements in cm, using the top of each size's range.
 * Brands vary, so your own measurements always give the best fit.
 */
export const SIZE_CHART: Record<LetterSize, Required<Measurements>> = {
  XS: { waist: 64, hip: 89 },
  S: { waist: 69, hip: 94 },
  M: { waist: 76, hip: 102 },
  L: { waist: 84, hip: 109 },
  XL: { waist: 94, hip: 117 },
  XXL: { waist: 102, hip: 124 },
}

export const hasMine = (m: Measurements) => m.waist !== undefined || m.hip !== undefined

export function bodyFor(size: SizeChoice, mine: Measurements): Measurements {
  return size === 'mine' ? mine : SIZE_CHART[size]
}

export const isSized = (p: Pattern) => p.inputs.some((i) => i.measurement)

/** Starting values for a pattern: its defaults, with body measurements filled in. */
export function initialValues(p: Pattern, body: Measurements): Record<string, number> {
  return Object.fromEntries(p.inputs.map((i) => [i.key, (i.measurement && body[i.measurement]) || i.default]))
}
