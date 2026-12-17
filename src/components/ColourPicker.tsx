import { PALETTE, PRINTS, colourName, type Look } from '../lib/colors'
import { PrintSwatch } from '../illustrations/Illustration'

function Swatches({ value, onChange, label }: { value: string; onChange: (hex: string) => void; label: string }) {
  const custom = colourName(value) === 'Custom'
  return (
    <div className="swatches" role="radiogroup" aria-label={label}>
      {PALETTE.map((c) => (
        <button
          key={c.hex}
          type="button"
          role="radio"
          aria-checked={c.hex === value}
          aria-label={c.name}
          className={c.hex === value ? 'swatch on' : 'swatch'}
          style={{ background: c.hex }}
          onClick={() => onChange(c.hex)}
        />
      ))}
      <label className={custom ? 'swatch custom on' : 'swatch custom'} style={custom ? { background: value } : undefined}>
        <input type="color" value={value} onChange={(e) => onChange(e.target.value)} aria-label={`Custom ${label}`} />
      </label>
    </div>
  )
}

export function ColourPicker({ look, onChange, trimLabel }: { look: Look; onChange: (l: Look) => void; trimLabel?: string }) {
  return (
    <section className="picker">
      <div className="picker-row">
        <div className="picker-label">
          Fabric <b>{colourName(look.colour)}</b>
        </div>
        <Swatches value={look.colour} label="fabric colour" onChange={(colour) => onChange({ ...look, colour })} />
      </div>
      <div className="picker-row">
        <div className="picker-label">Print</div>
        <div className="prints">
          {PRINTS.map((p) => (
            <button
              key={p.id}
              type="button"
              className={p.id === look.print ? 'print on' : 'print'}
              onClick={() => onChange({ ...look, print: p.id })}
            >
              <PrintSwatch print={p.id} colour={look.colour} />
              {p.label}
            </button>
          ))}
        </div>
      </div>
      {trimLabel && (
        <div className="picker-row">
          <div className="picker-label">
            {trimLabel} <b>{colourName(look.trim)}</b>
          </div>
          <Swatches value={look.trim} label={`${trimLabel} colour`} onChange={(trim) => onChange({ ...look, trim })} />
        </div>
      )}
    </section>
  )
}
