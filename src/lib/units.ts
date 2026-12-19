export type Units = 'cm' | 'in'

const FRACTIONS = ['', '⅛', '¼', '⅜', '½', '⅝', '¾', '⅞']

/** Format a length in cm: to the nearest 0.5 cm, or nearest ⅛ inch. */
export function formatLength(cm: number, units: Units): string {
  if (units === 'cm') {
    const step = cm < 2 ? 20 : 2 // small hems need finer steps: 0.75 cm, not 1 cm
    return `${Math.round(cm * step) / step} cm`
  }
  const eighths = Math.round((cm / 2.54) * 8)
  const whole = Math.floor(eighths / 8)
  const rem = eighths % 8
  if (whole === 0 && rem === 0) return '0"'
  return `${whole || ''}${FRACTIONS[rem]}"`
}

/** Fabric to buy: rounded up to the next 5 cm (in metres) or ⅛ yard. */
export function formatFabric(cm: number, units: Units): string {
  if (units === 'cm') return `${(Math.ceil(cm / 5) * 5) / 100} m`
  const eighths = Math.ceil((cm / 91.44) * 8)
  const whole = Math.floor(eighths / 8)
  return `${whole || ''}${FRACTIONS[eighths % 8]} yd`
}

/** Common fabric widths, in cm, with the label used in each unit system. */
export const FABRIC_WIDTHS: Record<Units, { cm: number; label: string }[]> = {
  cm: [
    { cm: 112, label: '112 cm' },
    { cm: 140, label: '140 cm' },
    { cm: 150, label: '150 cm' },
  ],
  in: [
    { cm: 44 * 2.54, label: '44"' },
    { cm: 54 * 2.54, label: '54"' },
    { cm: 60 * 2.54, label: '60"' },
  ],
}

export const toUnits = (cm: number, u: Units) => (u === 'cm' ? cm : cm / 2.54)
export const fromUnits = (v: number, u: Units) => (u === 'cm' ? v : v * 2.54)
