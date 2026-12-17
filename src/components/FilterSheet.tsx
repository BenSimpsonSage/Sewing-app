import { useState } from 'react'
import type { Measurements } from '../patterns/types'
import { hasMine, type SizeChoice } from '../lib/sizes'
import type { Units } from '../lib/units'
import { HaveField, SizeChips, WidthChips } from './Filters'
import { IconClose } from './Icons'

interface Props {
  open: boolean
  onClose: () => void
  count: number
  units: Units
  measurements: Measurements
  size: SizeChoice
  setSize: (s: SizeChoice) => void
  fabricWidth: number
  setFabricWidth: (cm: number) => void
  have: number | null
  setHave: (cm: number | null) => void
}

/** Slide-up panel with the fabric and size filters. */
export function FilterSheet(p: Props) {
  const [reset, setReset] = useState(0) // remounts the amount box when cleared
  return (
    <div className={p.open ? 'sheet-overlay open' : 'sheet-overlay'} onClick={p.onClose} aria-hidden={!p.open}>
      <div className="bottom-sheet" role="dialog" aria-label="Filters" onClick={(e) => e.stopPropagation()}>
        <div className="grabber" />
        <div className="bottom-sheet-head">
          <h2>Filters</h2>
          <button type="button" className="icon-btn" onClick={p.onClose} aria-label="Close">
            <IconClose />
          </button>
        </div>

        <div className="filter-group">
          <h3>Fabric I have</h3>
          <p className="hint">Only show patterns you can make with this much fabric.</p>
          <HaveField key={`${p.units}-${reset}`} have={p.have} onChange={p.setHave} units={p.units} />
        </div>
        <div className="filter-group">
          <h3>Fabric width</h3>
          <WidthChips width={p.fabricWidth} onChange={p.setFabricWidth} units={p.units} />
        </div>
        <div className="filter-group">
          <h3>Clothing size</h3>
          <p className="hint">Used for the skirts.</p>
          <SizeChips size={p.size} onChange={p.setSize} showMine={hasMine(p.measurements)} />
        </div>

        <div className="sheet-actions">
          <button type="button" className="btn ghost" onClick={() => {
              p.setHave(null)
              setReset((r) => r + 1)
            }}
          >
            Clear
          </button>
          <button type="button" className="btn primary" onClick={p.onClose}>
            Show {p.count} pattern{p.count === 1 ? '' : 's'}
          </button>
        </div>
      </div>
    </div>
  )
}
