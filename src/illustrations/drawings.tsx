import type { FC } from 'react'

/**
 * Drawings of each finished design, on a 200 × 200 canvas.
 * f = main fabric fill (colour or print), t = trim colour, st = stitch colour.
 * Shading is drawn with see-through black/white on top, so it works with any colour.
 */
interface P {
  f: string
  t: string
  st: string
}
interface Drawing {
  label: string
  draw: FC<P>
  ground?: boolean
}

const LINE = { stroke: 'rgba(0,0,0,.2)', strokeWidth: 1.2, strokeLinejoin: 'round' as const }
const Shade = ({ d, o = 0.12 }: { d: string; o?: number }) => <path d={d} fill="#000" opacity={o} />
const Light = ({ d, o = 0.16 }: { d: string; o?: number }) => <path d={d} fill="#fff" opacity={o} />
const Crease = ({ d, o = 0.14, w = 1.5 }: { d: string; o?: number; w?: number }) => (
  <path d={d} fill="none" stroke="#000" opacity={o} strokeWidth={w} strokeLinecap="round" />
)
const Stitch = ({ d, st }: { d: string; st: string }) => (
  <path d={d} fill="none" stroke={st} strokeWidth={1.1} strokeDasharray="3 2.5" strokeLinecap="round" />
)

/** Wavy ring outline for the scrunchie. */
function scallop(cx: number, cy: number, r: number, n: number, amp: number) {
  let d = ''
  for (let i = 0; i < n; i++) {
    const a = (k: number) => ((i + k) / n) * Math.PI * 2
    const p = (rr: number, k: number) => `${(cx + rr * Math.cos(a(k))).toFixed(1)} ${(cy + rr * Math.sin(a(k))).toFixed(1)}`
    if (i === 0) d += `M${p(r, 0)}`
    d += ` Q${p(r + amp, 0.5)} ${p(r, 1)}`
  }
  return d + 'Z'
}
const circlePath = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0Z`

/** Diagonal quilting lines inside a square at (x, y) of size s. */
function quilting(x: number, y: number, s: number, gap: number) {
  let d = ''
  for (let c = gap; c < 2 * s; c += gap) {
    const [x1, y1] = c <= s ? [c, 0] : [s, c - s]
    const [x2, y2] = c <= s ? [0, c] : [c - s, s]
    d += `M${x + x1} ${y + y1} L${x + x2} ${y + y2} `
  }
  return d
}

const PENCILS = ['#e4572e', '#f3a712', '#ffd23f', '#76b041', '#17bebb', '#2e86de', '#7d5ba6', '#e84a8a', '#8d6e63', '#333']

export const DRAWINGS: Record<string, Drawing> = {
  // ───────── Home ─────────
  'envelope-cushion': {
    label: 'Square cushion',
    draw: ({ f }) => (
      <>
        <path d="M42 52 Q100 40 158 52 Q170 110 158 168 Q100 180 42 168 Q30 110 42 52Z" fill={f} {...LINE} />
        <Shade d="M36 120 Q100 150 164 120 Q164 146 158 168 Q100 180 42 168 Q36 146 36 120Z" o={0.1} />
        <Light d="M52 62 Q90 52 120 60 Q90 74 60 96 Q50 80 52 62Z" />
        <Crease d="M46 58 Q58 64 62 78" />
        <Crease d="M154 58 Q142 64 138 78" />
        <Crease d="M46 162 Q58 156 62 142" />
        <Crease d="M154 162 Q142 156 138 142" />
        <ellipse cx={100} cy={110} rx={10} ry={6} fill="#000" opacity={0.06} />
      </>
    ),
  },
  napkins: {
    label: 'Folded napkin on a plate',
    draw: ({ f, st }) => (
      <>
        <circle cx={100} cy={112} r={66} fill="#f4f2ef" stroke="rgba(0,0,0,.1)" />
        <circle cx={100} cy={112} r={48} fill="#fbfaf8" stroke="rgba(0,0,0,.05)" />
        <rect x={76} y={46} width={48} height={132} rx={3} fill={f} {...LINE} />
        <rect x={76} y={46} width={12} height={132} fill="#000" opacity={0.12} />
        <Light d="M92 50 L120 50 L120 90 L92 120Z" o={0.1} />
        <Stitch d="M92 52 L119 52 L119 172 L92 172" st={st} />
      </>
    ),
  },
  'tea-towel': {
    label: 'Tea towel on a hook',
    draw: ({ f, st }) => (
      <>
        <path d="M86 26 L114 26" stroke="#9a948c" strokeWidth={4} strokeLinecap="round" />
        <path d="M100 26 L100 34" stroke="#9a948c" strokeWidth={3} />
        <path d="M95 48 Q94 30 100 30 Q106 30 105 48" fill="none" stroke={f} strokeWidth={4} />
        <path d="M58 46 L142 46 L145 170 Q100 177 55 170Z" fill={f} {...LINE} />
        <Shade d="M126 46 L142 46 L145 170 L128 173Z" o={0.08} />
        <Light d="M62 50 L78 50 L76 170 L60 169Z" o={0.12} />
        <Crease d="M100 50 L100 168" o={0.07} w={2} />
        <Stitch d="M61 54 L139 54" st={st} />
        <Stitch d="M59 163 Q100 169 141 163" st={st} />
      </>
    ),
  },
  pillowcase: {
    label: 'Pillow in a pillowcase',
    draw: ({ f, st }) => (
      <>
        <path d="M28 72 Q100 60 172 72 Q178 116 172 158 Q100 170 28 158 Q22 116 28 72Z" fill={f} {...LINE} />
        <Shade d="M24 125 Q100 150 176 125 Q176 142 172 158 Q100 170 28 158 Q24 142 24 125Z" o={0.1} />
        <Light d="M36 80 Q80 70 120 76 Q80 90 44 110 Q34 96 36 80Z" />
        <path d="M150 68 Q154 115 150 162" fill="none" stroke="#000" opacity={0.18} strokeWidth={1.5} />
        <Stitch d="M145 69 Q149 115 145 161" st={st} />
        <Crease d="M32 78 Q44 84 46 96" />
        <Crease d="M32 152 Q44 146 46 134" />
      </>
    ),
  },
  placemats: {
    label: 'Placemat with a plate',
    draw: ({ f, st }) => (
      <>
        <rect x={22} y={56} width={156} height={104} rx={8} fill={f} {...LINE} />
        <Shade d="M22 140 L178 140 L178 152 Q178 160 170 160 L30 160 Q22 160 22 152Z" o={0.08} />
        <rect x={28} y={62} width={144} height={92} rx={5} fill="none" stroke={st} strokeWidth={1.1} strokeDasharray="3 2.5" />
        <circle cx={100} cy={108} r={36} fill="#fbfaf8" stroke="rgba(0,0,0,.12)" />
        <circle cx={100} cy={108} r={25} fill="none" stroke="rgba(0,0,0,.07)" />
        <rect x={46} y={84} width={4} height={50} rx={2} fill="#b8b4ae" />
        <path d="M43 76 L43 90 Q48 96 53 90 L53 76" fill="none" stroke="#b8b4ae" strokeWidth={2.5} />
        <path d="M152 76 Q160 92 156 110 L156 134 L152 134Z" fill="#b8b4ae" />
      </>
    ),
  },
  bunting: {
    label: 'Bunting',
    ground: false,
    draw: ({ f, t, st }) => {
      const y = (x: number) => {
        const u = (x - 10) / 180
        return 40 * (1 - u) ** 2 + 160 * (1 - u) * u + 40 * u * u
      }
      return (
        <>
          {[33, 66, 100, 134, 167].map((cx) => {
            const xl = cx - 15
            const xr = cx + 15
            return (
              <g key={cx}>
                <path d={`M${xl} ${y(xl)} L${xr} ${y(xr)} L${cx} ${y(cx) + 50}Z`} fill={f} {...LINE} />
                <path d={`M${cx} ${y(cx)} L${xr} ${y(xr)} L${cx} ${y(cx) + 50}Z`} fill="#000" opacity={0.1} />
                <Stitch d={`M${xl + 4} ${y(xl + 4) + 3} L${cx} ${y(cx) + 43} L${xr - 4} ${y(xr - 4) + 3}`} st={st} />
              </g>
            )
          })}
          <path d="M6 38 Q100 84 194 38" fill="none" stroke={t} strokeWidth={5} strokeLinecap="round" />
          <path d="M6 38 Q100 84 194 38" fill="none" stroke="#000" opacity={0.12} strokeWidth={1} />
        </>
      )
    },
  },
  'pot-holder': {
    label: 'Quilted pot holder',
    draw: ({ f, st }) => (
      <>
        <path d="M58 64 Q36 34 64 44" fill="none" stroke={f} strokeWidth={5} strokeLinecap="round" />
        <rect x={45} y={56} width={112} height={112} rx={12} fill={f} {...LINE} />
        <Stitch d={quilting(51, 62, 100, 16)} st={st} />
        <rect x={51} y={62} width={100} height={100} rx={8} fill="none" stroke={st} strokeWidth={1.1} strokeDasharray="3 2.5" />
        <Shade d="M45 140 L157 140 L157 156 Q157 168 145 168 L57 168 Q45 168 45 156Z" o={0.1} />
        <Light d="M52 62 L100 62 L52 110Z" o={0.12} />
      </>
    ),
  },
  'baby-blanket': {
    label: 'Folded baby blanket',
    draw: ({ f, t, st }) => (
      <>
        <rect x={30} y={152} width={140} height={14} rx={6} fill={t} {...LINE} />
        <path d="M38 70 L128 70 L170 112 L170 152 Q170 160 162 160 L38 160 Q30 160 30 152 L30 78 Q30 70 38 70Z" fill={f} {...LINE} />
        <Stitch d="M38 77 L125 77 L163 115 L163 152 L37 152 L37 77" st={st} />
        <path d="M128 70 L170 112 L128 112Z" fill={t} {...LINE} />
        <Shade d="M128 112 L170 112 L162 120 L128 120Z" o={0.1} />
        <Light d="M36 76 L90 76 L36 120Z" o={0.12} />
      </>
    ),
  },
  'storage-basket': {
    label: 'Fabric storage basket',
    draw: ({ f, t, st }) => (
      <>
        <path d="M40 80 L72 62 L162 62 L130 80Z" fill={t} {...LINE} />
        <Shade d="M40 80 L72 62 L162 62 L130 80Z" o={0.3} />
        <path d="M130 80 L162 62 L162 150 L130 170Z" fill={f} {...LINE} />
        <Shade d="M130 80 L162 62 L162 150 L130 170Z" o={0.2} />
        <rect x={40} y={80} width={90} height={90} fill={f} {...LINE} />
        <Light d="M40 80 L80 80 L40 140Z" o={0.1} />
        <path d="M40 80 L130 80 L130 100 L40 100Z" fill={t} {...LINE} />
        <path d="M130 80 L162 62 L162 82 L130 100Z" fill={t} {...LINE} />
        <Shade d="M130 80 L162 62 L162 82 L130 100Z" o={0.2} />
        <Stitch d="M42 84 L128 84" st="rgba(0,0,0,.3)" />
        <Shade d="M40 100 L130 100 L130 104 L40 104Z" o={0.15} />
        <Stitch d="M42 110 L128 110" st={st} />
      </>
    ),
  },

  // ───────── Bags ─────────
  'drawstring-bag': {
    label: 'Drawstring bag',
    draw: ({ f, t, st }) => (
      <>
        <path d="M70 66 Q100 74 130 66 Q152 92 154 130 Q156 172 100 174 Q44 172 46 130 Q48 92 70 66Z" fill={f} {...LINE} />
        <Shade d="M48 130 Q100 150 152 130 Q154 172 100 174 Q46 172 48 130Z" o={0.1} />
        <Light d="M62 90 Q72 80 82 84 Q70 110 66 150 Q54 130 62 90Z" o={0.14} />
        {[80, 90, 100, 110, 120].map((x, i) => (
          <Crease key={x} d={`M${x} 80 Q${x + (i - 2) * 4} 100 ${x + (i - 2) * 10} 118`} o={0.12} />
        ))}
        <path d="M64 58 Q100 68 136 58 L138 74 Q100 84 62 74Z" fill={f} {...LINE} />
        <Shade d="M64 58 Q100 68 136 58 L138 74 Q100 84 62 74Z" o={0.08} />
        <Stitch d="M63 72 Q100 82 137 72" st={st} />
        <path d="M64 66 Q46 74 48 96" fill="none" stroke={t} strokeWidth={3.5} strokeLinecap="round" />
        <path d="M136 66 Q154 74 152 96" fill="none" stroke={t} strokeWidth={3.5} strokeLinecap="round" />
        <circle cx={48} cy={99} r={4.5} fill={t} />
        <circle cx={152} cy={99} r={4.5} fill={t} />
      </>
    ),
  },
  'drawstring-backpack': {
    label: 'Drawstring backpack',
    draw: ({ f, t, st }) => (
      <>
        <path d="M66 52 Q100 22 134 52" fill="none" stroke={t} strokeWidth={3.5} />
        <path d="M62 54 Q100 62 138 54 L148 166 Q100 174 52 166Z" fill={f} {...LINE} />
        <Shade d="M54 140 Q100 152 146 140 L148 166 Q100 174 52 166Z" o={0.1} />
        <Light d="M66 66 L84 66 L72 150 L58 150Z" o={0.12} />
        <path d="M62 50 Q100 58 138 50 L139 64 Q100 72 61 64Z" fill={f} {...LINE} />
        <Stitch d="M62 63 Q100 71 138 63" st={st} />
        {[80, 92, 104, 116].map((x) => (
          <Crease key={x} d={`M${x} 70 L${x + (x - 98) * 0.3} 96`} o={0.12} />
        ))}
        <path d="M63 56 Q36 110 54 164" fill="none" stroke={t} strokeWidth={3.5} />
        <path d="M137 56 Q164 110 146 164" fill="none" stroke={t} strokeWidth={3.5} />
        <path d="M50 158 L58 166 L50 168Z" fill={t} />
        <path d="M150 158 L142 166 L150 168Z" fill={t} />
      </>
    ),
  },
  'tote-bag': {
    label: 'Tote bag',
    draw: ({ f, st }) => (
      <>
        {[
          [70, 92],
          [108, 130],
        ].map(([a, b]) => (
          <g key={a}>
            <path d={`M${a} 76 Q${(a + b) / 2 - 2} 14 ${b} 76`} fill="none" stroke="rgba(0,0,0,.25)" strokeWidth={10} />
            <path d={`M${a} 76 Q${(a + b) / 2 - 2} 14 ${b} 76`} fill="none" stroke={f} strokeWidth={8} />
          </g>
        ))}
        <path d="M48 72 L152 72 L156 168 Q100 172 44 168Z" fill={f} {...LINE} />
        <Shade d="M140 72 L152 72 L156 168 L143 169Z" o={0.1} />
        <Light d="M52 76 L76 76 L66 164 L48 164Z" o={0.12} />
        <Stitch d="M49 78 L151 78" st={st} />
        <Stitch d="M49 86 L151 86" st={st} />
        {[70, 92, 108, 130].map((x) => (
          <Stitch key={x} d={`M${x - 3} 76 L${x + 3} 76 L${x + 3} 88 L${x - 3} 88Z M${x - 3} 76 L${x + 3} 88`} st={st} />
        ))}
      </>
    ),
  },
  'zip-pouch': {
    label: 'Zip pouch',
    draw: ({ f, t, st }) => (
      <>
        <path d="M38 72 Q38 64 46 64 L154 64 Q162 64 162 72 L164 150 Q164 162 152 162 L48 162 Q36 162 36 150Z" fill={f} {...LINE} />
        <Shade d="M37 135 Q100 146 163 135 L164 150 Q164 162 152 162 L48 162 Q36 162 36 150Z" o={0.1} />
        <Light d="M44 78 Q80 74 110 80 Q80 96 46 112Z" o={0.12} />
        <rect x={38} y={60} width={124} height={11} rx={3} fill={t} {...LINE} />
        <path d="M40 65.5 L160 65.5" stroke="#000" opacity={0.35} strokeWidth={3} strokeDasharray="1.5 1.5" />
        <rect x={132} y={61} width={10} height={9} rx={2} fill="#cfd0d6" stroke="rgba(0,0,0,.25)" />
        <path d="M134 70 L140 70 L141.5 86 Q137 89 132.5 86Z" fill="#b8bac2" stroke="rgba(0,0,0,.25)" />
        <Stitch d="M40 76 L160 76" st={st} />
      </>
    ),
  },
  'laptop-sleeve': {
    label: 'Laptop sleeve',
    draw: ({ f, t, st }) => (
      <>
        <rect x={46} y={40} width={108} height={40} rx={4} fill="#c9ccd2" stroke="rgba(0,0,0,.2)" />
        <rect x={52} y={46} width={96} height={4} rx={2} fill="#b3b7bf" />
        <rect x={32} y={58} width={136} height={112} rx={12} fill={f} {...LINE} />
        <path d="M34 62 Q100 50 166 62 Q100 70 34 62Z" fill={t} />
        <Shade d="M34 62 Q100 50 166 62 Q100 70 34 62Z" o={0.25} />
        <Stitch d="M36 68 Q100 76 164 68" st={st} />
        <Shade d="M150 60 Q168 60 168 72 L168 158 Q168 170 156 170 L150 170Z" o={0.1} />
        <Light d="M38 72 L70 72 L40 140Z" o={0.12} />
      </>
    ),
  },
  'pencil-roll': {
    label: 'Open pencil roll',
    draw: ({ f, t, st }) => (
      <>
        <rect x={20} y={68} width={158} height={100} rx={5} fill={f} {...LINE} />
        <Shade d="M20 68 L178 68 L178 72 L20 72Z" o={0.1} />
        {PENCILS.map((c, i) => {
          const x = 31 + i * 14.5
          return (
            <g key={c}>
              <rect x={x} y={84} width={8} height={40} fill={c} />
              <path d={`M${x} 84 L${x + 4} 74 L${x + 8} 84Z`} fill="#f1d7a9" />
              <path d={`M${x + 2.6} 77.5 L${x + 4} 74 L${x + 5.4} 77.5Z`} fill={c} />
            </g>
          )
        })}
        <rect x={20} y={112} width={158} height={56} rx={4} fill={f} {...LINE} />
        <Shade d="M20 112 L178 112 L178 168 L20 168Z" o={0.08} />
        <path d="M20 112 L178 112" stroke="#fff" opacity={0.35} strokeWidth={2} />
        {Array.from({ length: 11 }, (_, i) => (
          <Stitch key={i} d={`M${27.5 + i * 14.5} 114 L${27.5 + i * 14.5} 166`} st={st} />
        ))}
        <path d="M178 112 Q194 118 188 142" fill="none" stroke={t} strokeWidth={3.5} strokeLinecap="round" />
        <path d="M178 116 Q198 104 192 88" fill="none" stroke={t} strokeWidth={3.5} strokeLinecap="round" />
      </>
    ),
  },

  // ───────── Clothing ─────────
  ruana: {
    label: 'Ruana wrap on a hanger',
    draw: ({ f, st }) => (
      <>
        <path d="M100 38 L100 30 Q100 22 107 23 Q112 25 110 30" fill="none" stroke="#8a847c" strokeWidth={2.5} />
        <path d="M100 38 L62 54 L138 54Z" fill="none" stroke="#8a847c" strokeWidth={3} strokeLinejoin="round" />
        <path d="M100 40 L62 52 Q40 60 34 92 L28 172 L96 172 L97 62 Q99 50 100 40Z" fill={f} {...LINE} />
        <path d="M100 40 L138 52 Q160 60 166 92 L172 172 L104 172 L103 62 Q101 50 100 40Z" fill={f} {...LINE} />
        <Shade d="M104 172 L172 172 L166 92 Q160 60 138 52 L140 90 Z" o={0.1} />
        <Shade d="M96 172 L97 62 L90 66 L84 172Z" o={0.12} />
        <Light d="M40 90 L58 62 L60 172 L32 172Z" o={0.1} />
        <Crease d="M70 70 L66 168" o={0.1} w={2} />
        <Crease d="M130 70 L134 168" o={0.1} w={2} />
        <Stitch d="M31 166 L95 166 M105 166 L169 166" st={st} />
      </>
    ),
  },
  'gathered-skirt': {
    label: 'Gathered skirt',
    draw: ({ f, st }) => (
      <>
        <path d="M66 56 L134 56 Q158 110 168 166 Q134 176 100 170 Q66 176 32 166 Q42 110 66 56Z" fill={f} {...LINE} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path
            key={i}
            d={`M${70 + i * 10} 58 L${38 + i * 21} 168 L${48 + i * 21} 170Z`}
            fill={i % 2 ? '#fff' : '#000'}
            opacity={i % 2 ? 0.08 : 0.08}
          />
        ))}
        <Stitch d="M37 159 Q68 168 100 163 Q134 168 163 159" st={st} />
        <rect x={64} y={40} width={72} height={18} rx={4} fill={f} {...LINE} />
        {Array.from({ length: 12 }, (_, i) => (
          <Crease key={i} d={`M${69 + i * 5.6} 42 L${69 + i * 5.6} 56`} o={0.16} w={1.2} />
        ))}
      </>
    ),
  },
  'circle-skirt': {
    label: 'Circle skirt',
    draw: ({ f, st }) => (
      <>
        <path d="M74 50 L126 50 Q170 100 186 158 Q166 170 146 162 Q124 176 100 166 Q76 176 54 162 Q34 170 14 158 Q30 100 74 50Z" fill={f} {...LINE} />
        <Shade d="M86 52 L54 162 Q76 176 100 166 L94 52Z" o={0.1} />
        <Shade d="M112 52 L146 162 Q166 170 186 158 L120 52Z" o={0.1} />
        <Light d="M76 52 L14 158 Q34 170 54 162Z" o={0.1} />
        <Stitch d="M19 152 Q36 162 54 156 Q76 170 100 160 Q124 170 146 156 Q166 162 181 152" st={st} />
        <rect x={72} y={36} width={56} height={15} rx={4} fill={f} {...LINE} />
        <Shade d="M72 44 L128 44 L128 51 L72 51Z" o={0.1} />
        {Array.from({ length: 9 }, (_, i) => (
          <Crease key={i} d={`M${77 + i * 5.8} 38 L${77 + i * 5.8} 49`} o={0.15} w={1.1} />
        ))}
      </>
    ),
  },
  'half-apron': {
    label: 'Waist apron',
    draw: ({ f, st }) => (
      <>
        <path d="M50 58 Q28 64 26 92 Q25 112 36 132" fill="none" stroke="rgba(0,0,0,.2)" strokeWidth={8} strokeLinecap="round" />
        <path d="M50 58 Q28 64 26 92 Q25 112 36 132" fill="none" stroke={f} strokeWidth={6} strokeLinecap="round" />
        <path d="M150 58 Q174 64 176 98 Q177 112 170 124" fill="none" stroke="rgba(0,0,0,.2)" strokeWidth={8} strokeLinecap="round" />
        <path d="M150 58 Q174 64 176 98 Q177 112 170 124" fill="none" stroke={f} strokeWidth={6} strokeLinecap="round" />
        <path d="M54 64 L146 64 L148 164 L52 164Z" fill={f} {...LINE} />
        <Shade d="M54 64 L146 64 L146 70 L54 70Z" o={0.12} />
        <Light d="M56 70 L80 70 L64 160 L54 160Z" o={0.12} />
        <Crease d="M86 72 L84 160" o={0.08} w={2} />
        <Crease d="M116 72 L118 160" o={0.08} w={2} />
        <Stitch d="M58 68 L57 160 M142 68 L143 160 M55 154 L145 154" st={st} />
        <rect x={48} y={50} width={104} height={15} rx={3} fill={f} {...LINE} />
        <Stitch d="M50 53 L150 53 M50 62 L150 62" st={st} />
      </>
    ),
  },

  // ───────── Simple makes ─────────
  coasters: {
    label: 'Coasters with a mug',
    draw: ({ f, st }) => (
      <>
        <rect x={22} y={92} width={78} height={78} rx={6} fill={f} {...LINE} />
        <rect x={28} y={98} width={66} height={66} rx={4} fill="none" stroke={st} strokeDasharray="3 2.5" />
        <rect x={88} y={66} width={92} height={92} rx={6} fill={f} {...LINE} />
        <rect x={94} y={72} width={80} height={80} rx={4} fill="none" stroke={st} strokeDasharray="3 2.5" />
        <path d="M158 102 L172 94" stroke="#f1eee8" strokeWidth={9} strokeLinecap="round" />
        <circle cx={134} cy={112} r={29} fill="#fbfaf8" stroke="rgba(0,0,0,.15)" />
        <circle cx={134} cy={112} r={23} fill="#6f4a33" />
      </>
    ),
  },
  tablecloth: {
    label: 'Tablecloth on a table',
    draw: ({ f, st }) => (
      <>
        <path d="M32 120 L32 176 M168 120 L168 176" stroke="#8d6e53" strokeWidth={8} strokeLinecap="round" />
        <path d="M42 62 L158 62 L184 92 L16 92Z" fill={f} {...LINE} />
        <path d="M16 92 L184 92 L188 140 Q172 132 156 140 Q138 148 120 140 Q100 132 80 140 Q62 148 44 140 Q28 132 12 140Z" fill={f} {...LINE} />
        <Shade d="M16 92 L184 92 L188 140 Q172 132 156 140 Q138 148 120 140 Q100 132 80 140 Q62 148 44 140 Q28 132 12 140Z" />
        <Stitch d="M15 132 Q28 125 44 133 Q62 141 80 133 Q100 125 120 133 Q138 141 156 133 Q172 125 185 132" st={st} />
      </>
    ),
  },
  'table-runner': {
    label: 'Table runner on a table',
    draw: ({ f, st }) => (
      <>
        <path d="M30 96 L32 176 M170 96 L168 176" stroke="#8d6e53" strokeWidth={8} strokeLinecap="round" />
        <path d="M42 62 L158 62 L188 92 L12 92Z" fill="#b58d68" {...LINE} />
        <rect x={12} y={92} width={176} height={9} fill="#8d6e53" />
        <path d="M80 62 L120 62 L130 92 L130 148 L70 148 L70 92Z" fill={f} {...LINE} />
        <Shade d="M70 92 L130 92 L130 148 L70 148Z" />
        <Stitch d="M75 92 L75 143 L125 143 L125 92" st={st} />
      </>
    ),
  },
  curtains: {
    label: 'Pair of curtains',
    ground: false,
    draw: ({ f, st }) => (
      <>
        <rect x={52} y={44} width={96} height={106} fill="#dcebf3" stroke="#f7f5f1" strokeWidth={6} />
        <path d="M100 44 L100 150 M52 97 L148 97" stroke="#f7f5f1" strokeWidth={4} />
        <path d="M12 34 L188 34" stroke="#8a847c" strokeWidth={5} strokeLinecap="round" />
        {[22, 122].map((x) => (
          <g key={x}>
            <rect x={x} y={27} width={56} height={148} rx={2} fill={f} {...LINE} />
            <Crease d={`M${x + 10} 44 V172 M${x + 23} 44 V172 M${x + 36} 44 V172 M${x + 48} 44 V172`} w={3} />
            <Stitch d={`M${x} 41 H${x + 56} M${x} 160 H${x + 56}`} st={st} />
          </g>
        ))}
      </>
    ),
  },
  'bento-bag': {
    label: 'Knotted bento bag',
    draw: ({ f, st }) => (
      <>
        <path d="M98 62 Q70 50 50 24 Q88 24 106 58Z" fill={f} {...LINE} />
        <path d="M102 62 Q130 50 150 24 Q112 24 94 58Z" fill={f} {...LINE} />
        <path d="M94 66 Q42 92 34 136 Q36 176 100 176 Q164 176 166 136 Q158 92 106 66Z" fill={f} {...LINE} />
        <Shade d="M106 66 Q158 92 166 136 Q130 120 100 72Z" />
        <Stitch d="M101 78 Q128 120 161 136" st={st} />
        <Crease d="M92 76 Q72 100 62 128 M98 78 Q90 104 88 130" />
        <rect x={86} y={52} width={28} height={20} rx={9} fill={f} {...LINE} />
      </>
    ),
  },
  'key-fob': {
    label: 'Key fob',
    draw: ({ f, st }) => (
      <>
        <path d="M100 116 C40 76 64 26 100 26 C136 26 160 76 100 116" fill="none" stroke="rgba(0,0,0,.22)" strokeWidth={20} />
        <path d="M100 116 C40 76 64 26 100 26 C136 26 160 76 100 116" fill="none" stroke={f} strokeWidth={18} />
        <rect x={88} y={100} width={24} height={22} rx={3} fill={f} {...LINE} />
        <Stitch d="M90 113 H110 M90 117 H110" st={st} />
        <rect x={86} y={121} width={28} height={8} rx={3} fill="#c4c6cc" stroke="rgba(0,0,0,.3)" />
        <path d="M100 130 V136 Q88 138 88 150 Q88 162 100 162 Q112 162 112 150 V143" fill="none" stroke="#b3b6bd" strokeWidth={5} strokeLinecap="round" />
      </>
    ),
  },
  'book-cover': {
    label: 'Book in a fabric cover',
    draw: ({ f, st }) => (
      <>
        <rect x={50} y={36} width={110} height={140} rx={3} fill="#f4efe4" stroke="rgba(0,0,0,.25)" />
        <rect x={42} y={28} width={112} height={142} rx={5} fill={f} {...LINE} />
        <Shade d="M42 33 Q42 28 47 28 H56 V170 H47 Q42 170 42 165Z" o={0.18} />
        <Light d="M62 34 H104 L62 110Z" o={0.12} />
        <Stitch d="M60 33 H149 V165 H60" st={st} />
      </>
    ),
  },
  'burp-cloth': {
    label: 'Folded burp cloth',
    draw: ({ f, t, st }) => (
      <>
        <rect x={50} y={34} width={104} height={142} rx={8} fill={t} {...LINE} />
        <path d="M54 30 H112 L148 66 V164 Q148 172 140 172 H54 Q46 172 46 164 V38 Q46 30 54 30Z" fill={f} {...LINE} />
        <path d="M112 30 L148 66 H112Z" fill={t} {...LINE} />
        <Stitch d="M110 36 H52 V166 H142 V70" st={st} />
      </>
    ),
  },

  // ───────── Accessories ─────────
  scrunchie: {
    label: 'Scrunchie',
    draw: ({ f }) => (
      <>
        <path d={scallop(100, 108, 56, 14, 14) + circlePath(100, 108, 20)} fillRule="evenodd" fill={f} {...LINE} />
        <circle cx={100} cy={108} r={27} fill="none" stroke="#000" opacity={0.12} strokeWidth={12} />
        {Array.from({ length: 14 }, (_, i) => {
          const a = ((i + 0.5) / 14) * Math.PI * 2
          return (
            <Crease
              key={i}
              d={`M${100 + 25 * Math.cos(a)} ${108 + 25 * Math.sin(a)} L${100 + 54 * Math.cos(a)} ${108 + 54 * Math.sin(a)}`}
              o={0.13}
              w={2}
            />
          )
        })}
        <Light d="M60 80 Q80 56 110 56 Q84 70 74 96Z" o={0.16} />
      </>
    ),
  },
  'infinity-scarf': {
    label: 'Infinity scarf',
    draw: ({ f }) => {
      // Laid flat with one twist, so it forms an ∞.
      const left = 'M100 110 C78 74 28 66 24 108 C20 150 74 148 100 110'
      const right = 'M100 110 C122 74 172 66 176 108 C180 150 126 148 100 110'
      const twist = 'M84 132 C96 122 104 98 116 88'
      return (
        <>
          {[left, right].map((d) => (
            <g key={d}>
              <path d={d} fill="none" stroke="rgba(0,0,0,.22)" strokeWidth={30} />
              <path d={d} fill="none" stroke={f} strokeWidth={28} />
            </g>
          ))}
          <path d="M40 92 C52 78 70 80 82 92" fill="none" stroke="#fff" opacity={0.2} strokeWidth={6} strokeLinecap="round" />
          <path d="M118 92 C130 80 148 78 160 92" fill="none" stroke="#fff" opacity={0.2} strokeWidth={6} strokeLinecap="round" />
          <path d="M36 128 C50 140 70 140 84 128" fill="none" stroke="#000" opacity={0.12} strokeWidth={8} strokeLinecap="round" />
          <path d="M116 128 C130 140 150 140 164 128" fill="none" stroke="#000" opacity={0.12} strokeWidth={8} strokeLinecap="round" />
          <path d={twist} fill="none" stroke="rgba(0,0,0,.22)" strokeWidth={30} strokeLinecap="round" />
          <path d={twist} fill="none" stroke={f} strokeWidth={28} strokeLinecap="round" />
          <path d={twist} fill="none" stroke="#000" opacity={0.1} strokeWidth={28} strokeLinecap="round" />
          <path d="M60 104 C66 112 66 118 60 124" fill="none" stroke="#000" opacity={0.15} strokeWidth={1.5} />
          <path d="M140 104 C134 112 134 118 140 124" fill="none" stroke="#000" opacity={0.15} strokeWidth={1.5} />
        </>
      )
    },
  },
}
