import type { CSSProperties } from 'react'
import type { Pattern } from '../patterns/types'
import { DIFFICULTY } from '../patterns/library'
import type { Look } from '../lib/colors'
import { Illustration } from '../illustrations/Illustration'

interface Props {
  pattern: Pattern
  look: Look
  onOpen: () => void
  need?: string
  wide?: boolean
}

export function PatternTile({ pattern, look, onOpen, need, wide }: Props) {
  return (
    <button type="button" className={wide ? 'tile wide' : 'tile'} onClick={onOpen}>
      <div className="tile-art" style={{ '--tint': look.colour } as CSSProperties}>
        <Illustration id={pattern.id} look={look} />
      </div>
      <div className="tile-body">
        <h3>{pattern.name}</h3>
        <p>
          {DIFFICULTY[pattern.difficulty]} · {pattern.time}
        </p>
        {need && <p className="tile-need">{need}</p>}
      </div>
    </button>
  )
}
