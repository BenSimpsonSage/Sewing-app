import type { MeasurementKey, Measurements, PatternInput } from '../patterns/types'
import type { Units } from '../lib/units'
import { NumberField } from '../components/NumberField'

const FIELDS: (PatternInput & { key: MeasurementKey })[] = [
  { key: 'waist', label: 'Waist', default: 76, min: 40, max: 200, hint: 'Around your natural waist, the narrowest part' },
  { key: 'hip', label: 'Hip', default: 100, min: 50, max: 220, hint: 'Around the fullest part of your hips' },
]

interface Props {
  units: Units
  setUnits: (u: Units) => void
  measurements: Measurements
  setMeasurements: (m: Measurements) => void
}

export function MeScreen({ units, setUnits, measurements, setMeasurements }: Props) {
  return (
    <div className="screen">
      <header className="page-head">
        <p className="eyebrow">Settings</p>
        <h1>Me</h1>
      </header>

      <section className="panel">
        <h3>Units</h3>
        <div className="seg">
          {(['cm', 'in'] as const).map((u) => (
            <button key={u} type="button" className={u === units ? 'on' : ''} onClick={() => setUnits(u)}>
              {u === 'cm' ? 'Centimetres' : 'Inches'}
            </button>
          ))}
        </div>
      </section>

      <section className="panel">
        <h3>My measurements</h3>
        <p className="hint">Measure over underwear, with the tape snug but not tight. The skirts use these when you pick "Mine".</p>
        <div className="fields">
          {FIELDS.map((input) => (
            <NumberField
              key={`${input.key}-${units}`}
              input={input}
              value={measurements[input.key] ?? input.default}
              units={units}
              onChange={(v) => setMeasurements({ ...measurements, [input.key]: v })}
            />
          ))}
        </div>
      </section>

      <section className="panel">
        <h3>About these patterns</h3>
        <p className="hint">
          Every pattern is drafted from your measurements using standard dressmaking arithmetic: rectangles, circles
          and fixed seam allowances. The patterns and
          drawings were made with the help of AI and have not been test-sewn, so check the sums on the Sizes tab and
          try a scrap version first.
        </p>
      </section>
    </div>
  )
}
