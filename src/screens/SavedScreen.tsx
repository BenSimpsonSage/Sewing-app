import { PATTERNS } from '../patterns/library'
import type { Look } from '../lib/colors'
import { PatternTile } from '../components/PatternTile'
import { IconHeart } from '../components/Icons'

export function SavedScreen({ saved, lookFor, onOpen }: { saved: string[]; lookFor: (id: string) => Look; onOpen: (id: string) => void }) {
  const list = PATTERNS.filter((p) => saved.includes(p.id))
  return (
    <div className="screen">
      <header className="page-head">
        <p className="eyebrow">Your collection</p>
        <h1>Saved</h1>
      </header>
      {list.length ? (
        <div className="grid">
          {list.map((p) => (
            <PatternTile key={p.id} pattern={p} look={lookFor(p.id)} onOpen={() => onOpen(p.id)} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">
            <IconHeart />
          </div>
          <h2>Nothing saved yet</h2>
          <p>Tap the heart on any pattern to keep it here, with the colours you picked.</p>
        </div>
      )}
    </div>
  )
}
