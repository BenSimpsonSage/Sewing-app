import { useState, type CSSProperties } from 'react'
import type { Measurements, Pattern, PatternInput } from '../patterns/types'
import { DIFFICULTY } from '../patterns/library'
import { BASIC_TOOLS, META } from '../patterns/meta'
import type { Look } from '../lib/colors'
import { formatFabric, formatLength, type Units } from '../lib/units'
import { bodyFor, hasMine, initialValues, isSized, type SizeChoice } from '../lib/sizes'
import { layoutPieces, minFabricWidth } from '../lib/fabric'
import { Illustration } from '../illustrations/Illustration'
import { NumberField } from '../components/NumberField'
import { PieceDiagram } from '../components/PieceDiagram'
import { FabricLayout } from '../components/FabricLayout'
import { SizeChips, WidthChips } from '../components/Filters'
import { ColourPicker } from '../components/ColourPicker'
import { IconBack, IconCheck, IconHeart } from '../components/Icons'

type Tab = 'overview' | 'sizes' | 'cutting' | 'steps'
const TABS: [Tab, string][] = [
  ['overview', 'Overview'],
  ['sizes', 'Sizes'],
  ['cutting', 'Cutting'],
  ['steps', 'Steps'],
]

interface Props {
  pattern: Pattern
  units: Units
  measurements: Measurements
  size: SizeChoice
  setSize: (s: SizeChoice) => void
  fabricWidth: number
  setFabricWidth: (cm: number) => void
  look: Look
  setLook: (l: Look) => void
  done: number[]
  setDone: (d: number[]) => void
  saved: boolean
  onToggleSave: () => void
  onBack: () => void
}

export function PatternScreen(props: Props) {
  const { pattern, units, measurements, size, setSize, fabricWidth, setFabricWidth, look, setLook, done, setDone } = props
  const meta = META[pattern.id]
  const sized = isSized(pattern)
  const [values, setValues] = useState(() => initialValues(pattern, sized ? bodyFor(size, measurements) : {}))
  const [version, setVersion] = useState(0) // remounts the number boxes when a size chip fills them in
  const [tab, setTab] = useState<Tab>('overview')

  const f = (cm: number) => formatLength(cm, units)
  const result = pattern.compute(values, f)
  const layout = layoutPieces(result.pieces, fabricWidth)
  const body = bodyFor(size, measurements)
  const fabricText = layout ? formatFabric(layout.length, units) : 'Too wide'
  const pieceCount = result.pieces.reduce((n, p) => n + p.count, 0)

  const show = (input: PatternInput) => {
    const v = values[input.key]
    if (input.kind === 'ratio') return `${v}×`
    if (input.kind === 'count') return String(Math.round(v))
    return f(v)
  }

  const pickSize = (s: SizeChoice) => {
    setSize(s)
    const b = bodyFor(s, measurements)
    setValues((old) => {
      const next = { ...old }
      for (const i of pattern.inputs) if (i.measurement && b[i.measurement]) next[i.key] = b[i.measurement]!
      return next
    })
    setVersion((v) => v + 1)
  }

  const toggleStep = (i: number) => setDone(done.includes(i) ? done.filter((d) => d !== i) : [...done, i])
  const doneCount = done.filter((i) => i < result.steps.length).length

  return (
    <div className="detail">
      <div className="hero" style={{ '--tint': look.colour } as CSSProperties}>
        <button type="button" className="round-btn left" onClick={props.onBack} aria-label="Back">
          <IconBack />
        </button>
        <button
          type="button"
          className={props.saved ? 'round-btn right on' : 'round-btn right'}
          onClick={props.onToggleSave}
          aria-label={props.saved ? 'Remove from saved' : 'Save'}
          aria-pressed={props.saved}
        >
          <IconHeart filled={props.saved} />
        </button>
        <Illustration id={pattern.id} look={look} className="hero-art" />
      </div>

      <div className="sheet">
        <div className="sheet-head">
          <p className="eyebrow">{pattern.category}</p>
          <h1>{pattern.name}</h1>
          <p className="summary">{pattern.summary}</p>
        </div>

        <ColourPicker look={look} onChange={setLook} trimLabel={meta.trimLabel} />

        <nav className="seg sticky" aria-label="Pattern sections">
          {TABS.map(([id, label]) => (
            <button key={id} type="button" className={id === tab ? 'on' : ''} onClick={() => setTab(id)}>
              {label}
            </button>
          ))}
        </nav>

        {tab === 'overview' && (
          <div className="tab-body">
            <div className="stats">
              <div className="stat">
                <span>Level</span>
                <b>{DIFFICULTY[pattern.difficulty]}</b>
              </div>
              <div className="stat">
                <span>Time</span>
                <b>{pattern.time}</b>
              </div>
              <div className="stat">
                <span>Fabric</span>
                <b>{fabricText}</b>
              </div>
              <div className="stat">
                <span>Pieces</span>
                <b>{pieceCount}</b>
              </div>
            </div>

            {pattern.inputs.length > 0 && (
              <section className="panel">
                <div className="panel-head">
                  <h3>Finished size</h3>
                  <button type="button" className="link" onClick={() => setTab('sizes')}>
                    Change
                  </button>
                </div>
                <dl className="rows">
                  {sized && (
                    <div>
                      <dt>Size</dt>
                      <dd>{size === 'mine' ? 'My measurements' : size}</dd>
                    </div>
                  )}
                  {pattern.inputs.map((i) => (
                    <div key={i.key}>
                      <dt>{i.label}</dt>
                      <dd>{show(i)}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            <section className="panel">
              <h3>Shopping list</h3>
              <ul className="ticks">
                <li>
                  {layout ? `${fabricText} of ${f(fabricWidth)} wide fabric` : `Fabric at least ${f(minFabricWidth(result.pieces))} wide`}
                </li>
                {result.materials.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </section>

            <section className="panel">
              <h3>Tools</h3>
              <ul className="ticks">
                {BASIC_TOOLS.map((t) => (
                  <li key={t}>{t}</li>
                ))}
                <li>Machine needle: {meta.needle}</li>
              </ul>
            </section>

            <section className="panel">
              <h3>Skills you'll practise</h3>
              <div className="chips wrap">
                {meta.skills.map((s) => (
                  <span key={s} className="chip static">
                    {s}
                  </span>
                ))}
              </div>
            </section>

            {result.tips?.map((t) => (
              <p key={t} className="callout">
                <b>Tip</b> {t}
              </p>
            ))}
          </div>
        )}

        {tab === 'sizes' && (
          <div className="tab-body">
            {pattern.inputs.length > 0 ? (
              <section className="panel">
                <h3>Your size</h3>
                {sized && (
                  <>
                    <SizeChips size={size} onChange={pickSize} showMine={hasMine(measurements)} />
                    <p className="hint">
                      {size === 'mine'
                        ? 'Using your measurements from the Me tab.'
                        : `Size ${size} = waist ${f(body.waist!)}, hip ${f(body.hip!)}. Sizes vary between brands, so add your own measurements on the Me tab for the best fit.`}
                    </p>
                  </>
                )}
                <div className="fields">
                  {pattern.inputs.map((input) => (
                    <NumberField
                      key={`${input.key}-${units}-${version}`}
                      input={input}
                      value={values[input.key]}
                      units={units}
                      onChange={(v) => setValues((old) => ({ ...old, [input.key]: v }))}
                    />
                  ))}
                </div>
              </section>
            ) : (
              <p className="callout">This pattern comes in one size.</p>
            )}

            {result.warnings?.map((w) => (
              <p key={w} className="callout warn">
                {w}
              </p>
            ))}

            <section className="panel">
              <h3>Cut measurements</h3>
              <table className="cut-table">
                <thead>
                  <tr>
                    <th>Piece</th>
                    <th>Cut</th>
                    <th>Size</th>
                  </tr>
                </thead>
                <tbody>
                  {result.pieces.map((p) => (
                    <tr key={p.name}>
                      <td>
                        {p.name}
                        {p.material && <small>{p.material}</small>}
                      </td>
                      <td>{p.count}</td>
                      <td>
                        {p.shape.kind === 'quarterRing'
                          ? `r ${f(p.shape.inner)} / ${f(p.shape.outer)}`
                          : `${f(p.shape.w)} × ${f(p.shape.h)}`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="hint">
                Seam allowances are included.
                {units === 'in' && ' Inches are rounded to the nearest ⅛".'}
              </p>
            </section>

            <details className="panel formulas">
              <summary>How these numbers are worked out</summary>
              <ul className="ticks">
                {result.formulas.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </details>
          </div>
        )}

        {tab === 'cutting' && (
          <div className="tab-body">
            <section className="panel">
              <div className="panel-head">
                <h3>Fabric layout</h3>
                <b className="accent">{fabricText}</b>
              </div>
              <WidthChips width={fabricWidth} onChange={setFabricWidth} units={units} />
              {layout ? (
                <>
                  <FabricLayout layout={layout} f={f} />
                  <p className="hint">
                    Grain runs down the fabric. Wash fabric before cutting.
                    {result.pieces.some((p) => p.shape.kind === 'quarterRing') && ' The circle is cut on fabric folded in four.'}
                    {result.pieces.some((p) => p.material) && ' Lining and wadding pieces are cut separately.'}
                  </p>
                </>
              ) : (
                <p className="callout warn">Too wide for this fabric. You need fabric at least {f(minFabricWidth(result.pieces))} wide.</p>
              )}
            </section>

            {result.pieces.map((piece) => (
              <section className="panel" key={piece.name}>
                <div className="panel-head">
                  <h3>{piece.name}</h3>
                  <span className="chip static">{piece.cut}</span>
                </div>
                {piece.material && <p className="hint">From {piece.material}</p>}
                <PieceDiagram piece={piece} f={f} />
                <p className="piece-dims">
                  {piece.shape.kind === 'rect'
                    ? `${f(piece.shape.w)} × ${f(piece.shape.h)}`
                    : piece.shape.kind === 'triangle'
                      ? `${f(piece.shape.w)} across × ${f(piece.shape.h)} to the point`
                      : `Radius ${f(piece.shape.inner)} and ${f(piece.shape.outer)} from the folded corner`}
                </p>
              </section>
            ))}
          </div>
        )}

        {tab === 'steps' && (
          <div className="tab-body">
            <div className="progress">
              <div className="bar">
                <span style={{ width: `${(doneCount / result.steps.length) * 100}%` }} />
              </div>
              <span>
                {doneCount} of {result.steps.length}
              </span>
              {doneCount > 0 && (
                <button type="button" className="link" onClick={() => setDone([])}>
                  Reset
                </button>
              )}
            </div>
            <ol className="checklist">
              {result.steps.map((s, i) => {
                const isDone = done.includes(i)
                return (
                  <li key={i}>
                    <button type="button" className={isDone ? 'step done' : 'step'} onClick={() => toggleStep(i)} aria-pressed={isDone}>
                      <span className="tick">{isDone ? <IconCheck /> : i + 1}</span>
                      <span className="text">{s}</span>
                    </button>
                  </li>
                )
              })}
            </ol>
            {doneCount === result.steps.length && <p className="callout success">All done. Enjoy your new {pattern.name.toLowerCase()}!</p>}
            {result.tips?.map((t) => (
              <p key={t} className="callout">
                <b>Tip</b> {t}
              </p>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
