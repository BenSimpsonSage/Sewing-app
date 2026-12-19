import type { Pattern, PatternInput, Shape } from './types'

const SA = 1.5 // ≈ 5/8"
const rect = (w: number, h: number, grain?: 'horizontal'): Shape => ({ kind: 'rect', w, h, grain })
const size = (key: string, label: string, def: number, min: number, max: number, hint?: string): PatternInput => ({
  key, label, default: def, min, max, hint,
})
const count = (def: number): PatternInput => ({ key: 'n', label: 'How many', default: def, min: 1, max: 12, kind: 'count' })

/** Two layers sewn right sides together, turned through a gap and topstitched. */
const turnThrough = (f: (cm: number) => string, gap: number) => [
  `Pin a front and back right sides together. Stitch all round ${f(SA)} from the edge, leaving a ${f(gap)} gap in one side.`,
  'Trim the corners diagonally, without cutting the stitching.',
  'Turn right side out through the gap, push the corners out and press, folding the gap edges in.',
  `Topstitch all round ${f(0.5)} from the edge, which closes the gap.`,
]
const layers = 'Each layer = finished size + 2 seam allowances in each direction.'

export const SIMPLE_PATTERNS: Pattern[] = [
  {
    id: 'coasters', name: 'Fabric coasters', category: 'Kitchen', difficulty: 1, time: '15 min each',
    summary: 'Quick padded squares that use up scraps.',
    inputs: [size('s', 'Finished size', 11, 8, 15), count(4)],
    compute: ({ s, n }, f) => {
      const c = Math.round(n)
      const sq = rect(s + 2 * SA, s + 2 * SA)
      return {
        pieces: [
          { name: 'Front', cut: `Cut ${c}`, count: c, shape: sq },
          { name: 'Back', cut: `Cut ${c}`, count: c, shape: sq },
          { name: 'Wadding', cut: `Cut ${c}`, count: c, shape: rect(s, s), material: 'fusible cotton wadding' },
        ],
        materials: ['Cotton scraps', 'Fusible cotton wadding', 'Matching thread'],
        steps: ['Iron the wadding to the middle of the wrong side of each back.', ...turnThrough(f, 5)],
        formulas: [layers, 'The wadding is cut to the finished size, to keep the seams thin.'],
      }
    },
  },
  {
    id: 'tablecloth', name: 'Tablecloth', category: 'Kitchen', difficulty: 1, time: '1.5 hours',
    summary: 'A hemmed cloth made to fit your table.',
    inputs: [
      size('w', 'Table width', 80, 40, 130), size('l', 'Table length', 120, 40, 300),
      size('d', 'Drop', 20, 10, 40, 'How far it hangs down each side'),
    ],
    compute: ({ w, l, d }, f) => ({
      pieces: [{ name: 'Cloth', cut: 'Cut 1', count: 1, shape: rect(w + 2 * d + 6, l + 2 * d + 6) }],
      materials: ['Cotton, linen or poly-cotton', 'Matching thread'],
      steps: [
        'Wash and press the fabric, then cut the cloth.',
        `Press ${f(1)} to the wrong side on all four edges, then another ${f(2)}.`,
        'Fold the corners in neatly and pin.',
        'Stitch close to the inner fold all the way round, pivoting at the corners. Press.',
      ],
      formulas: [`Each side = table size + 2 drops + 2 hems (${f(3)} each).`],
    }),
  },
  {
    id: 'table-runner', name: 'Table runner', category: 'Kitchen', difficulty: 1, time: '1 hour',
    summary: 'A reversible runner that hangs over each end of the table.',
    inputs: [
      size('l', 'Table length', 160, 60, 300), size('d', 'Drop at each end', 20, 0, 40),
      size('w', 'Runner width', 35, 20, 60, 'About a third of the table width'),
    ],
    compute: ({ l, d, w }, f) => {
      const shape = rect(w + 2 * SA, l + 2 * d + 2 * SA)
      return {
        pieces: [
          { name: 'Front', cut: 'Cut 1', count: 1, shape },
          { name: 'Back', cut: 'Cut 1', count: 1, shape, material: 'backing fabric' },
        ],
        materials: ['Medium cotton or linen', 'The same amount of backing fabric', 'Matching thread'],
        steps: ['Wash and press both fabrics before cutting.', ...turnThrough(f, 10)],
        formulas: ['Length = table length + 2 drops + 2 seam allowances.', 'Width = runner width + 2 seam allowances.'],
      }
    },
  },
  {
    id: 'curtains', name: 'Simple curtains', category: 'Home', difficulty: 2, time: '3 hours',
    summary: 'A pair of unlined curtains that slide onto a rod.',
    inputs: [
      size('w', 'Rod width', 120, 40, 135), size('l', 'Finished length', 140, 40, 270, 'Top of rod to hem'),
      size('p', 'Rod pocket depth', 6, 4, 10, 'Must slide easily over your rod'),
    ],
    compute: ({ w, l, p }, f) => ({
      pieces: [{ name: 'Curtain', cut: 'Cut 2', count: 2, shape: rect(w + 10, l + p + 1 + 15) }],
      materials: ['Curtain-weight cotton or linen', 'Matching thread'],
      steps: [
        'Wash and press the fabric first, because curtains can shrink.',
        `Side hems: fold ${f(2.5)} to the wrong side, then ${f(2.5)} again. Press and stitch.`,
        `Rod pocket: fold the top edge down ${f(1)}, then ${f(p)}. Stitch close to the lower fold, leaving the ends open.`,
        `Bottom hem: fold up ${f(7.5)}, then ${f(7.5)} again. Hang it to check the length, then stitch.`,
      ],
      formulas: [
        'Together the curtains are twice the rod width, so each one finishes at the full rod width.',
        `Cut width = rod width + 2 side hems (${f(5)} each).`,
        `Cut length = finished length + pocket + ${f(1)} turned under + bottom hem (${f(15)}).`,
      ],
    }),
  },
  {
    id: 'bento-bag', name: 'Bento bag', category: 'Bags', difficulty: 1, time: '45 min',
    summary: 'A tie-top bag folded from one long strip, with just two seams.',
    inputs: [size('s', 'Finished strip width', 30, 20, 50)],
    compute: ({ s }, f) => ({
      pieces: [{ name: 'Strip', cut: 'Cut 1', count: 1, shape: rect(s + 4, 3 * s + 4) }],
      materials: ['Cotton or linen that looks good on both sides', 'Matching thread'],
      steps: [
        `Hem all four edges: fold ${f(1)} to the wrong side, then ${f(1)} again, and stitch.`,
        `Lay the strip right side up, long edges at the top and bottom. Press it into three ${f(s)} squares, then open it flat.`,
        'Fold the right square over the middle one. Stitch them together along the bottom edge only.',
        'Fold the left square over the middle one. Stitch it to the middle square along the top edge only, keeping the right square out of the way.',
        'Turn right side out and press. Tie the two long points together to close it.',
      ],
      formulas: ['The finished strip is 3 times as long as it is wide.', `Cut size = finished size + a ${f(2)} hem on every edge.`],
    }),
  },
  {
    id: 'key-fob', name: 'Key fob', category: 'Accessories', difficulty: 1, time: '30 min',
    summary: 'A wrist loop with a clip for your keys.',
    inputs: [size('l', 'Loop, all the way round', 35, 28, 45), size('w', 'Strap width', 2.5, 2, 4, 'Must match your clip')],
    compute: ({ l, w }, f) => ({
      pieces: [
        { name: 'Strap', cut: 'Cut 1', count: 1, shape: rect(l + 2, 4 * w, 'horizontal') },
        { name: 'Interfacing', cut: 'Cut 1', count: 1, shape: rect(l + 2, 4 * w, 'horizontal'), material: 'light fusible interfacing' },
      ],
      materials: ['Cotton scrap', `Swivel clip with a ${f(w)} opening`, 'Light fusible interfacing, strong thread'],
      steps: [
        'Iron the interfacing to the wrong side of the strap.',
        `Press the strap in half lengthwise, open it, press both long edges to the centre, then fold again (${f(w)} wide).`,
        `Thread on the clip. Open out the folds at the short ends and stitch the ends right sides together ${f(1)} from the edge. Press the seam open and refold.`,
        'Topstitch close to both long edges, all the way round.',
        `Slide the clip next to the seam. Stitch across both layers ${f(1.5)} from the clip, back and forth 3 times.`,
      ],
      formulas: [`Length = loop + 2 seam allowances (${f(1)} each).`, 'Width = 4 × strap width, because it is folded in four.'],
    }),
  },
  {
    id: 'book-cover', name: 'Book cover', category: 'Accessories', difficulty: 1, time: '1 hour',
    summary: 'A slip-on cover for a notebook, diary or paperback.',
    inputs: [size('h', 'Book height', 21, 10, 32), size('c', 'Front cover width', 15, 10, 25), size('s', 'Spine thickness', 1.5, 0.5, 5)],
    compute: ({ h, c, s }, f) => {
      const shape = rect(2 * c + s + 1 + 14 + 2 * SA, h + 1.5 + 2 * SA)
      return {
        pieces: [
          { name: 'Outer', cut: 'Cut 1', count: 1, shape },
          { name: 'Lining', cut: 'Cut 1', count: 1, shape, material: 'lining cotton' },
        ],
        materials: ['Quilting cotton', 'The same amount of lining cotton', 'Matching thread'],
        steps: [
          `Pin the outer and lining right sides together. Stitch all round ${f(SA)} from the edge, leaving an ${f(8)} gap in the middle of the top edge.`,
          'Trim the corners, turn right side out and press, folding the gap edges in. Topstitch the two short ends.',
          `Lay it lining side up and fold in ${f(7)} at each short end to make the flaps. Check the fit round the closed book.`,
          'Pin, then stitch along the whole top and bottom, very close to the edge. This closes the gap and holds the flaps.',
          'Bend the book covers back and slide them into the flaps.',
        ],
        formulas: [
          `Width = 2 covers + spine + ${f(1)} ease + 2 flaps (${f(7)} each) + 2 seam allowances.`,
          `Height = book height + ${f(1.5)} for ease and edge stitching + 2 seam allowances.`,
        ],
      }
    },
  },
  {
    id: 'burp-cloth', name: 'Burp cloth', category: 'Baby & kids', difficulty: 1, time: '30 min',
    summary: 'A soft, absorbent shoulder cloth. An easy baby gift.',
    inputs: [size('w', 'Finished width', 25, 18, 35), size('h', 'Finished length', 45, 30, 60)],
    compute: ({ w, h }, f) => {
      const shape = rect(w + 2 * SA, h + 2 * SA)
      return {
        pieces: [
          { name: 'Front', cut: 'Cut 1', count: 1, shape },
          { name: 'Back', cut: 'Cut 1', count: 1, shape, material: 'cotton towelling' },
        ],
        materials: ['Front: cotton or flannel', `Back: cotton towelling, ${f(w + 2 * SA)} × ${f(h + 2 * SA)}`, 'Matching thread'],
        steps: ['Wash both fabrics first, because towelling shrinks.', ...turnThrough(f, 8)],
        formulas: [layers],
      }
    },
  },
]
