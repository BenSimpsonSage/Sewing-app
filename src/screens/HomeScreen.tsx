import { useState } from 'react'
import { CATEGORIES, PATTERNS } from '../patterns/library'
import type { Measurements, Pattern } from '../patterns/types'
import type { Look } from '../lib/colors'
import { layoutPieces } from '../lib/fabric'
import { bodyFor, initialValues, isSized, type SizeChoice } from '../lib/sizes'
import { formatFabric, type Units } from '../lib/units'
import { PatternTile } from '../components/PatternTile'
import { FilterSheet } from '../components/FilterSheet'
import { IconFilter, IconSearch } from '../components/Icons'

interface Props {
  onOpen: (id: string) => void
  lookFor: (id: string) => Look
  units: Units
  measurements: Measurements
  size: SizeChoice
  setSize: (s: SizeChoice) => void
  fabricWidth: number
  setFabricWidth: (cm: number) => void
  have: number | null
  setHave: (cm: number | null) => void
}

/** Fabric needed for a pattern at its default size (or the chosen clothing size). */
export function fabricNeed(p: Pattern, size: SizeChoice, measurements: Measurements, fabricWidth: number) {
  const values = initialValues(p, isSized(p) ? bodyFor(size, measurements) : {})
  return layoutPieces(p.compute(values, String).pieces, fabricWidth)?.length ?? null
}

export function HomeScreen(props: Props) {
  const { onOpen, lookFor, units, measurements, size, fabricWidth, have } = props
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [sheet, setSheet] = useState(false)

  const q = query.trim().toLowerCase()
  const rows = PATTERNS.map((p) => ({ p, need: fabricNeed(p, size, measurements, fabricWidth) }))
  const shown = rows.filter(
    ({ p, need }) =>
      (category === 'All' || p.category === category) &&
      (!q || `${p.name} ${p.summary} ${p.category}`.toLowerCase().includes(q)) &&
      need !== null &&
      (have === null || need <= have),
  )
  if (have !== null) shown.sort((a, b) => a.need! - b.need!)
  const filtering = q !== '' || category !== 'All' || have !== null
  const quick = PATTERNS.filter((p) => p.difficulty === 1 && p.time.includes('min'))

  return (
    <div className="screen">
      <header className="page-head">
        <p className="eyebrow">{PATTERNS.length} sewing patterns</p>
        <h1>What will you make?</h1>
      </header>

      <div className="search-row">
        <label className="search">
          <IconSearch />
          <input type="search" placeholder="Search patterns" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <button type="button" className={have !== null ? 'icon-btn filled on' : 'icon-btn filled'} onClick={() => setSheet(true)} aria-label="Filters">
          <IconFilter />
          {have !== null && <span className="dot" />}
        </button>
      </div>

      <div className="chips scroll-x">
        {['All', ...CATEGORIES].map((c) => (
          <button key={c} type="button" className={c === category ? 'chip active' : 'chip'} onClick={() => setCategory(c)}>
            {c}
          </button>
        ))}
      </div>

      {!filtering && (
        <section className="block">
          <div className="block-head">
            <h2>Quick makes</h2>
            <span>Under an hour</span>
          </div>
          <div className="carousel">
            {quick.map((p) => (
              <PatternTile key={p.id} pattern={p} look={lookFor(p.id)} onOpen={() => onOpen(p.id)} wide />
            ))}
          </div>
        </section>
      )}

      <section className="block">
        <div className="block-head">
          <h2>{filtering ? 'Results' : 'All patterns'}</h2>
          <span>
            {shown.length}
            {have !== null && ` fit ${formatFabric(have, units)}`}
          </span>
        </div>
        <div className="grid">
          {shown.map(({ p, need }) => (
            <PatternTile
              key={p.id}
              pattern={p}
              look={lookFor(p.id)}
              onOpen={() => onOpen(p.id)}
              need={`${formatFabric(need!, units)} fabric`}
            />
          ))}
        </div>
        {shown.length === 0 && <p className="empty">No patterns match. Try clearing a filter.</p>}
      </section>

      <FilterSheet open={sheet} onClose={() => setSheet(false)} count={shown.length} {...props} />
    </div>
  )
}
