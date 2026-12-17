import { useState } from 'react'
import type { PatternInput } from '../patterns/types'
import { formatLength, fromUnits, toUnits, type Units } from '../lib/units'

interface Props {
  input: PatternInput
  value: number
  units: Units
  onChange: (value: number) => void
}

/** Number entry that shows lengths in the chosen units but reports cm. Remount (key) when units change. */
export function NumberField({ input, value, units, onChange }: Props) {
  const kind = input.kind ?? 'length'
  const isLength = kind === 'length'
  const [text, setText] = useState(() => String(Math.round((isLength ? toUnits(value, units) : value) * 10) / 10))

  const toCm = (n: number) => (isLength ? fromUnits(n, units) : n)
  const inRange = (n: number) => Number.isFinite(n) && toCm(n) >= input.min - 1e-6 && toCm(n) <= input.max + 1e-6
  const valid = inRange(parseFloat(text))

  const suffix = isLength ? units : kind === 'ratio' ? '×' : ''
  const range = isLength
    ? `${formatLength(input.min, units)} – ${formatLength(input.max, units)}`
    : `${input.min} – ${input.max}`

  return (
    <label className="field">
      <span className="field-label">{input.label}</span>
      <span className="field-row">
        <input
          inputMode="decimal"
          value={text}
          className={valid ? '' : 'invalid'}
          onChange={(e) => {
            setText(e.target.value)
            const n = parseFloat(e.target.value)
            if (inRange(n)) onChange(toCm(n))
          }}
        />
        {suffix && <span className="field-suffix">{suffix}</span>}
      </span>
      {(!valid || input.hint) && (
        <span className={valid ? 'field-hint' : 'field-hint error'}>{valid ? input.hint : `Enter ${range}`}</span>
      )}
    </label>
  )
}
