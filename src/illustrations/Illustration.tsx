import { useId, type ReactNode } from 'react'
import { luminance, mix, type Look, type Print } from '../lib/colors'
import { DRAWINGS } from './drawings'

/** SVG <pattern> that fills shapes with a fabric print in the given colour. */
export function printDef(id: string, print: Print, base: string): ReactNode {
  const light = luminance(base) > 0.7 ? mix(base, '#000000', 0.22) : mix(base, '#ffffff', 0.6)
  const u = { id, patternUnits: 'userSpaceOnUse' as const }
  switch (print) {
    case 'stripe':
      return (
        <pattern {...u} width={10} height={10}>
          <rect width={10} height={10} fill={base} />
          <rect width={3.5} height={10} fill={light} />
        </pattern>
      )
    case 'dots':
      return (
        <pattern {...u} width={12} height={12}>
          <rect width={12} height={12} fill={base} />
          <circle cx={3} cy={3} r={1.8} fill={light} />
          <circle cx={9} cy={9} r={1.8} fill={light} />
        </pattern>
      )
    case 'gingham':
      return (
        <pattern {...u} width={12} height={12}>
          <rect width={12} height={12} fill={mix(base, '#ffffff', 0.78)} />
          <rect width={6} height={12} fill={base} opacity={0.55} />
          <rect width={12} height={6} fill={base} opacity={0.55} />
        </pattern>
      )
    case 'floral':
      return (
        <pattern {...u} width={24} height={24}>
          <rect width={24} height={24} fill={base} />
          {[
            [6, 6],
            [18, 18],
          ].map(([x, y]) => (
            <g key={x}>
              {[0, 72, 144, 216, 288].map((a) => (
                <circle
                  key={a}
                  cx={x + 2.6 * Math.cos((a * Math.PI) / 180)}
                  cy={y + 2.6 * Math.sin((a * Math.PI) / 180)}
                  r={2}
                  fill={light}
                />
              ))}
              <circle cx={x} cy={y} r={1.3} fill="#f3c96b" />
            </g>
          ))}
        </pattern>
      )
    default:
      return null
  }
}

/** Fill value for a look: plain colour, or a reference to its print pattern. */
const fillFor = (id: string, print: Print, colour: string) => (print === 'solid' ? colour : `url(#${id})`)

export function Illustration({ id, look, className }: { id: string; look: Look; className?: string }) {
  const uid = 'p' + useId().replace(/[^a-zA-Z0-9]/g, '')
  const drawing = DRAWINGS[id]
  if (!drawing) return null
  const Draw = drawing.draw
  const stitch = luminance(look.colour) > 0.6 ? 'rgba(0,0,0,.35)' : 'rgba(255,255,255,.65)'
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label={drawing.label}>
      <defs>{printDef(uid, look.print, look.colour)}</defs>
      {drawing.ground !== false && <ellipse cx={100} cy={182} rx={68} ry={7} fill="#000" opacity={0.08} />}
      <Draw f={fillFor(uid, look.print, look.colour)} t={look.trim} st={stitch} />
    </svg>
  )
}

/** Small square showing a print, for the print picker. */
export function PrintSwatch({ print, colour }: { print: Print; colour: string }) {
  const uid = 's' + useId().replace(/[^a-zA-Z0-9]/g, '')
  return (
    <svg viewBox="0 0 24 24" width={24} height={24} aria-hidden="true">
      <defs>{printDef(uid, print, colour)}</defs>
      <rect width={24} height={24} rx={7} fill={fillFor(uid, print, colour)} />
    </svg>
  )
}
