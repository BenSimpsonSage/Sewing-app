import type { Layout } from '../lib/fabric'

const VW = 300

/** Bird's-eye view of the fabric with every piece placed on it. */
export function FabricLayout({ layout, f }: { layout: Layout; f: (cm: number) => string }) {
  const s = (VW - 60) / layout.width
  const W = layout.width * s
  const H = layout.length * s
  const ox = 10
  const oy = 22
  return (
    <svg viewBox={`0 0 ${VW} ${H + oy + 12}`} className="diagram" role="img" aria-label="Cutting layout">
      <text x={ox + W / 2} y={12} className="d-dim-text" textAnchor="middle">
        Selvedge · {f(layout.width)} wide
      </text>
      <rect x={ox} y={oy} width={W} height={H} className="d-fabric" />
      {layout.placements.map((p, i) =>
        p.kind === 'rect' ? (
          <g key={i}>
            <rect x={ox + p.x * s} y={oy + p.y * s} width={p.w * s} height={p.h * s} className="d-piece" />
            {p.h * s > 14 && (
              <text
                x={ox + (p.x + p.w / 2) * s}
                y={oy + (p.y + p.h / 2) * s}
                className="d-small"
                textAnchor="middle"
                dominantBaseline="middle"
              >
                {p.name}
              </text>
            )}
          </g>
        ) : p.kind === 'tri' ? (
          <path
            key={i}
            className="d-piece"
            d={
              p.up
                ? `M${ox + p.x * s} ${oy + (p.y + p.h) * s} L${ox + (p.x + p.w) * s} ${oy + (p.y + p.h) * s} L${ox + (p.x + p.w / 2) * s} ${oy + p.y * s} Z`
                : `M${ox + p.x * s} ${oy + p.y * s} L${ox + (p.x + p.w) * s} ${oy + p.y * s} L${ox + (p.x + p.w / 2) * s} ${oy + (p.y + p.h) * s} Z`
            }
          />
        ) : (
          <g key={i}>
            <path
              fillRule="evenodd"
              className="d-piece"
              d={ring(ox + p.cx * s, oy + p.cy * s, p.outer * s, p.inner * s)}
            />
            <text x={ox + p.cx * s} y={oy + (p.cy - (p.inner + p.outer) / 2) * s} className="d-small" textAnchor="middle" dominantBaseline="middle">
              {p.name}
            </text>
          </g>
        ),
      )}
      <line x1={ox + W + 12} x2={ox + W + 12} y1={oy} y2={oy + H} className="d-dim" />
      <text
        x={ox + W + 22}
        y={oy + H / 2}
        className="d-dim-text"
        textAnchor="middle"
        transform={`rotate(90 ${ox + W + 22} ${oy + H / 2})`}
      >
        {f(layout.length)}
      </text>
    </svg>
  )
}

const circle = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0 Z`
const ring = (cx: number, cy: number, R: number, r: number) => circle(cx, cy, R) + circle(cx, cy, r)
