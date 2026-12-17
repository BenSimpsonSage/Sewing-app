import { useId } from 'react'
import type { Piece } from '../patterns/types'

const VW = 320
const VH = 230

interface Props {
  piece: Piece
  f: (cm: number) => string
  compact?: boolean
}

/** Draws a pattern piece to scale with its cut dimensions. */
export function PieceDiagram({ piece, f, compact = false }: Props) {
  const id = 'd' + useId().replace(/[^a-zA-Z0-9]/g, '') // safe inside url(#…)
  const arrow = `${id}-arrow`
  const pad = compact ? 10 : 42
  const { shape } = piece

  const defs = (
    <defs>
      <marker id={arrow} viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0 0L10 5L0 10z" className="d-arrowhead" />
      </marker>
    </defs>
  )
  const arrows = { markerStart: `url(#${arrow})`, markerEnd: `url(#${arrow})` }

  if (shape.kind === 'rect' || shape.kind === 'triangle') {
    const s = Math.min((VW - 2 * pad) / shape.w, (VH - 2 * pad) / shape.h)
    const rw = shape.w * s
    const rh = shape.h * s
    const x = (VW - rw) / 2
    const y = (VH - rh) / 2
    const tri = shape.kind === 'triangle'
    const horizontal = shape.kind === 'rect' && shape.grain === 'horizontal'
    return (
      <svg viewBox={`0 0 ${VW} ${VH}`} className="diagram" role="img" aria-label={`${piece.name}: ${f(shape.w)} by ${f(shape.h)}`}>
        {defs}
        {tri ? (
          <path d={`M${x} ${y} L${x + rw} ${y} L${x + rw / 2} ${y + rh} Z`} className="d-piece" />
        ) : (
          <rect x={x} y={y} width={rw} height={rh} rx={2} className="d-piece" />
        )}
        {!compact && (
          <>
            {tri ? (
              <line x1={VW / 2} x2={VW / 2} y1={y + rh * 0.45} y2={y + rh * 0.8} className="d-grain" {...arrows} />
            ) : horizontal ? (
              <line x1={x + rw * 0.2} x2={x + rw * 0.8} y1={y + rh * 0.78} y2={y + rh * 0.78} className="d-grain" {...arrows} />
            ) : (
              <line x1={x + rw * 0.18} x2={x + rw * 0.18} y1={y + rh * 0.2} y2={y + rh * 0.8} className="d-grain" {...arrows} />
            )}
            <text x={VW / 2} y={y + (tri ? rh * 0.28 : rh / 2)} className="d-name" dominantBaseline="middle" textAnchor="middle">
              {piece.name}
            </text>
            {/* width */}
            <line x1={x} x2={x + rw} y1={y - 14} y2={y - 14} className="d-dim" {...arrows} />
            <text x={x + rw / 2} y={y - 20} className="d-dim-text" textAnchor="middle">
              {f(shape.w)}
            </text>
            {/* height */}
            <line x1={x + rw + 14} x2={x + rw + 14} y1={y} y2={y + rh} className="d-dim" {...arrows} />
            <text
              x={x + rw + 22}
              y={y + rh / 2}
              className="d-dim-text"
              textAnchor="middle"
              transform={`rotate(90 ${x + rw + 22} ${y + rh / 2})`}
            >
              {f(shape.h)}
            </text>
          </>
        )}
      </svg>
    )
  }

  // Quarter circle cut on fabric folded in four; the fold corner is top-left.
  const s = (Math.min(VW, VH) - 2 * pad) / shape.outer
  const R = shape.outer * s
  const r = shape.inner * s
  const x = (VW - R) / 2
  const y = (VH - R) / 2
  const c = Math.SQRT1_2
  const path = `M${x + r} ${y} L${x + R} ${y} A${R} ${R} 0 0 1 ${x} ${y + R} L${x} ${y + r} A${r} ${r} 0 0 0 ${x + r} ${y} Z`
  return (
    <svg viewBox={`0 0 ${VW} ${VH}`} className="diagram" role="img" aria-label={`${piece.name}: inner radius ${f(shape.inner)}, outer radius ${f(shape.outer)}`}>
      {defs}
      <path d={path} className="d-piece" />
      {!compact && (
        <>
          <line x1={x} x2={x + R} y1={y} y2={y} className="d-fold" />
          <line x1={x} x2={x} y1={y} y2={y + R} className="d-fold" />
          <text x={x + R / 2} y={y - 8} className="d-fold-text" textAnchor="middle">
            FOLD
          </text>
          <text x={x - 8} y={y + R / 2} className="d-fold-text" textAnchor="middle" transform={`rotate(-90 ${x - 8} ${y + R / 2})`}>
            FOLD
          </text>
          <line x1={x} y1={y} x2={x + R * c} y2={y + R * c} className="d-dim" markerEnd={`url(#${arrow})`} />
          <circle cx={x + r * c} cy={y + r * c} r={3} className="d-dot" />
          <text x={x + r * c + 8} y={y + r * c - 4} className="d-dim-text">
            {f(shape.inner)}
          </text>
          <text x={x + R * c - 6} y={y + R * c + 16} className="d-dim-text" textAnchor="end">
            {f(shape.outer)}
          </text>
          <text x={x + R * 0.68} y={y + R * 0.26} className="d-name" textAnchor="middle">
            {piece.name}
          </text>
        </>
      )}
    </svg>
  )
}
