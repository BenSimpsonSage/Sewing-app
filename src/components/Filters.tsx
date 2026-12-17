import { useState } from 'react'
import { LETTER_SIZES, type SizeChoice } from '../lib/sizes'
import { FABRIC_WIDTHS, formatLength, type Units } from '../lib/units'

export function SizeChips({
  size,
  onChange,
  showMine,
}: {
  size: SizeChoice
  onChange: (s: SizeChoice) => void
  showMine: boolean
}) {
  const options: SizeChoice[] = showMine ? ['mine', ...LETTER_SIZES] : [...LETTER_SIZES]
  return (
    <div className="chips">
      {options.map((s) => (
        <button key={s} type="button" className={s === size ? 'chip active' : 'chip'} onClick={() => onChange(s)}>
          {s === 'mine' ? 'Mine' : s}
        </button>
      ))}
    </div>
  )
}

export function WidthChips({
  width,
  onChange,
  units,
}: {
  width: number
  onChange: (cm: number) => void
  units: Units
}) {
  const options = FABRIC_WIDTHS[units]
  const matched = options.some((o) => Math.abs(o.cm - width) < 0.5)
  return (
    <div className="chips">
      {options.map((o) => (
        <button
          key={o.label}
          type="button"
          className={Math.abs(o.cm - width) < 0.5 ? 'chip active' : 'chip'}
          onClick={() => onChange(o.cm)}
        >
          {o.label}
        </button>
      ))}
      {!matched && <span className="chip active">{formatLength(width, units)}</span>}
    </div>
  )
}

/** "Fabric I have" box: metres or yards; empty means no limit. Remount (key) when units change. */
export function HaveField({
  have,
  onChange,
  units,
}: {
  have: number | null
  onChange: (cm: number | null) => void
  units: Units
}) {
  const per = units === 'cm' ? 100 : 91.44
  const [text, setText] = useState(have === null ? '' : String(Math.round((have / per) * 100) / 100))
  return (
    <span className="field-row have">
      <input
        inputMode="decimal"
        placeholder="Any amount"
        value={text}
        onChange={(e) => {
          setText(e.target.value)
          const n = parseFloat(e.target.value)
          onChange(Number.isFinite(n) && n > 0 ? n * per : null)
        }}
      />
      <span className="field-suffix">{units === 'cm' ? 'm' : 'yd'}</span>
    </span>
  )
}
