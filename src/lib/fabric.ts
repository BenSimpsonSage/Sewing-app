import type { Piece } from '../patterns/types'

/** Space lost to selvedge on each side of the fabric, in cm. */
export const SELVEDGE = 1

export type Placement =
  | { kind: 'rect'; name: string; x: number; y: number; w: number; h: number }
  | { kind: 'tri'; name: string; x: number; y: number; w: number; h: number; up: boolean }
  | { kind: 'ring'; name: string; cx: number; cy: number; inner: number; outer: number }

export interface Layout {
  width: number
  length: number
  placements: Placement[]
}

/** Pieces cut from the main fabric. */
export const mainPieces = (pieces: Piece[]) => pieces.filter((p) => !p.material)

/** Narrowest fabric every main-fabric piece fits on. */
export function minFabricWidth(pieces: Piece[]): number {
  return Math.max(
    ...mainPieces(pieces).map((p) => (p.shape.kind === 'quarterRing' ? 2 * p.shape.outer : p.shape.w) + 2 * SELVEDGE),
  )
}

/**
 * A simple cutting layout that really works:
 *  1. circle pieces, cut on fabric folded in four, across the full width
 *  2. triangles in rows, alternating point-down / point-up so they nest
 *  3. rectangles in rows across the width, tallest first
 * Grain stays as drawn (no rotating). It may use a little more fabric than
 * an expert layout, never less. Returns null if a piece is too wide.
 */
export function layoutPieces(allPieces: Piece[], fabricWidth: number): Layout | null {
  const pieces = mainPieces(allPieces)
  const usable = fabricWidth - 2 * SELVEDGE
  if (minFabricWidth(pieces) > fabricWidth) return null
  const placements: Placement[] = []
  let y = 0

  for (const p of pieces) {
    const s = p.shape
    if (s.kind !== 'quarterRing') continue
    for (let i = 0; i < p.count; i++) {
      placements.push({ kind: 'ring', name: p.name, cx: fabricWidth / 2, cy: y + s.outer, inner: s.inner, outer: s.outer })
      y += 2 * s.outer
    }
  }

  for (const p of pieces) {
    const s = p.shape
    if (s.kind !== 'triangle') continue
    // k nested triangles take (k + 1) × half a width
    const perRow = Math.max(1, Math.floor((2 * usable) / s.w) - 1)
    for (let i = 0; i < p.count; i++) {
      const col = i % perRow
      if (i > 0 && col === 0) y += s.h
      placements.push({ kind: 'tri', name: p.name, x: SELVEDGE + (col * s.w) / 2, y, w: s.w, h: s.h, up: col % 2 === 1 })
    }
    if (p.count > 0) y += s.h
  }

  const rects = pieces
    .flatMap((p) => {
      const s = p.shape
      return s.kind === 'rect' ? Array.from({ length: p.count }, () => ({ name: p.name, w: s.w, h: s.h })) : []
    })
    .sort((a, b) => b.h - a.h)

  let x = SELVEDGE
  let rowH = 0
  for (const r of rects) {
    if (x + r.w > SELVEDGE + usable) {
      y += rowH
      x = SELVEDGE
      rowH = 0
    }
    placements.push({ kind: 'rect', name: r.name, x, y, w: r.w, h: r.h })
    x += r.w
    rowH = Math.max(rowH, r.h)
  }

  return { width: fabricWidth, length: y + rowH, placements }
}
