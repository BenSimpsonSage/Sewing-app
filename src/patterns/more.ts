import type { Pattern } from './types'

const SA = 1.5 // ≈ 5/8"

export const MORE_PATTERNS: Pattern[] = [
  // ───────────────────────── Home ─────────────────────────
  {
    id: 'tea-towel',
    name: 'Tea towel',
    category: 'Kitchen',
    difficulty: 1,
    time: '30 min',
    summary: 'A hemmed kitchen towel with a hanging loop.',
    inputs: [
      { key: 'w', label: 'Finished width', default: 50, min: 30, max: 70 },
      { key: 'h', label: 'Finished length', default: 70, min: 40, max: 90 },
    ],
    compute: ({ w, h }, f) => {
      const hem = 2 // 1 cm + 1 cm
      return {
        pieces: [
          { name: 'Towel', cut: 'Cut 1', count: 1, shape: { kind: 'rect', w: w + 2 * hem, h: h + 2 * hem } },
          { name: 'Loop', cut: 'Cut 1', count: 1, shape: { kind: 'rect', w: 14, h: 4, grain: 'horizontal' } },
        ],
        materials: ['Linen, cotton or linen-cotton mix (absorbent, not polyester)', 'Matching thread'],
        steps: [
          'Wash and dry the fabric first. Towels get washed hot and cotton shrinks.',
          `Loop: press the strip in half lengthwise, open it, press both long edges to the centre crease, then fold again (${f(1)} wide). Edgestitch along the open side.`,
          `Press ${f(1)} to the wrong side on all four edges, then another ${f(1)}.`,
          'Fold the loop in half and tuck both ends under the hem at one top corner, with the loop pointing up and out.',
          'Stitch close to the inner fold all the way round, pivoting at the corners.',
          'Flip the loop up over the hem and stitch across it again at the edge to hold it upright. Press.',
        ],
        formulas: [
          `Cut size = finished size + 2 × hem (${f(1)} + ${f(1)}) on every side.`,
          `Loop: ${f(4)} wide folded in four = ${f(1)}.`,
        ],
      }
    },
  },
  {
    id: 'pillowcase',
    name: 'Housewife pillowcase',
    category: 'Home',
    difficulty: 1,
    time: '45 min',
    summary: 'Cut from one long piece, with an inside flap that keeps the pillow in.',
    inputs: [
      { key: 'w', label: 'Finished width', default: 50, min: 30, max: 70, hint: 'UK standard is 50 × 75 cm' },
      { key: 'l', label: 'Finished length', default: 75, min: 40, max: 100 },
    ],
    compute: ({ w, l }, f) => {
      const flap = 15
      const hem = 3 // 1 cm + 2 cm, at each end
      const cutW = w + 2 * SA
      const cutL = 2 * l + flap + 2 * hem
      return {
        pieces: [{ name: 'Pillowcase', cut: 'Cut 1', count: 1, shape: { kind: 'rect', w: cutW, h: cutL } }],
        materials: ['Cotton percale, sateen or poly-cotton sheeting', 'Matching thread'],
        steps: [
          `Hem both short ends: fold ${f(1)} to the wrong side, then ${f(2)}, press and stitch.`,
          'Lay the piece right side up.',
          `Fold one end up, right sides together, so it lies ${f(l)} from the bottom fold. This is the front.`,
          `A ${f(flap)} strip of the other end now sticks out past it. Fold that flap back over the front's hemmed edge, so it covers the hemmed edge.`,
          `Pin the long sides through all layers and stitch both sides ${f(SA)} from the edge. Finish the seams.`,
          'Turn right side out, so the flap tucks inside. Press.',
        ],
        formulas: [
          `Width = finished width + 2 seam allowances.`,
          `Length = 2 × finished length (front and back) + flap (${f(flap)}) + 2 hems (${f(hem)} each).`,
        ],
      }
    },
  },
  {
    id: 'placemats',
    name: 'Lined placemats',
    category: 'Kitchen',
    difficulty: 1,
    time: '30 min each',
    summary: 'Reversible placemats, turned through and topstitched shut.',
    inputs: [
      { key: 'w', label: 'Finished width', default: 45, min: 25, max: 60 },
      { key: 'h', label: 'Finished height', default: 33, min: 20, max: 50 },
      { key: 'count', label: 'How many', default: 4, min: 1, max: 12, kind: 'count' },
    ],
    compute: ({ w, h, count }, f) => {
      const n = Math.round(count)
      const shape = { kind: 'rect' as const, w: w + 2 * SA, h: h + 2 * SA }
      return {
        pieces: [
          { name: 'Front', cut: `Cut ${n}`, count: n, shape },
          { name: 'Back', cut: `Cut ${n}`, count: n, shape },
        ],
        materials: [
          'Cotton, linen or canvas. Front and back can be different fabrics; the layout assumes one.',
          'Optional: fusible fleece or interfacing for a firmer mat',
          'Matching thread',
        ],
        steps: [
          'If using fusible fleece, iron it to the wrong side of each back now.',
          `Pin a front and back right sides together. Stitch all round ${f(SA)} from the edge, leaving a ${f(10)} gap on one long side.`,
          'Trim the corners diagonally (not through the stitching).',
          'Turn right side out through the gap. Push the corners out and press, folding the gap edges in neatly.',
          `Topstitch all round ${f(0.5)} from the edge. This closes the gap at the same time.`,
        ],
        formulas: ['Each piece = finished size + 2 seam allowances in each direction.'],
      }
    },
  },
  {
    id: 'bunting',
    name: 'Bunting',
    category: 'Home',
    difficulty: 1,
    time: '2 hours',
    summary: 'Double-sided triangle flags sewn into bias binding.',
    inputs: [
      { key: 'b', label: 'Flag width', default: 20, min: 10, max: 30 },
      { key: 'h', label: 'Flag height', default: 25, min: 10, max: 35, hint: 'Below the binding' },
      { key: 'n', label: 'Number of flags', default: 10, min: 2, max: 40, kind: 'count' },
      { key: 'gap', label: 'Gap between flags', default: 5, min: 0, max: 20 },
    ],
    compute: ({ b, h, n, gap }, f) => {
      const sa = 1
      const tape = 1.2 // how far the top edge sits inside 25 mm binding
      const tail = 50
      // finished triangle, extended up into the binding
      const H0 = h + tape
      const B0 = (b * H0) / h
      // add seam allowance to the two slanted sides
      const sinBase = Math.sin(Math.atan(H0 / (B0 / 2)))
      const sinPoint = Math.sin(Math.atan(B0 / 2 / H0))
      const cutW = B0 + (2 * sa) / sinBase
      const cutH = H0 + sa / sinPoint
      const flags = Math.round(n)
      const binding = flags * b + (flags - 1) * gap + 2 * tail
      return {
        pieces: [{ name: 'Flag', cut: `Cut ${2 * flags}`, count: 2 * flags, shape: { kind: 'triangle', w: cutW, h: cutH } }],
        materials: [
          'Cotton scraps, or quilting cotton. Mixing prints works well.',
          `25 mm (1") double-fold bias binding, ${f(binding)} long`,
          'Matching thread, point turner or chopstick',
        ],
        steps: [
          'Pair the triangles and pin each pair right sides together.',
          `Stitch down both slanted sides ${f(sa)} from the edge, pivoting at the point. Leave the top open.`,
          'Trim the point close to the stitching (not through it). Turn right side out, push the point out with a chopstick and press. Trim the top edge straight.',
          `Open the binding. Leave a ${f(tail)} tail, then slip the first flag's top edge right into the fold. Space the next flags ${f(gap)} apart and pin.`,
          'Fold the binding shut. Starting at one tail, edgestitch the whole length, stitching the tails shut and catching every flag.',
        ],
        formulas: [
          `The flag is first made ${f(tape)} taller so its top tucks into the binding.`,
          `Seam allowance (${f(sa)}) is added square to each slanted side. That adds a little more at the point and corners than ${f(sa)}, because the sides are at an angle.`,
          `Binding = flags × width + gaps between them + ${f(tail)} tie at each end.`,
        ],
        tips: ['Cut the triangles alternately point-up and point-down, as in the layout, to save fabric.'],
      }
    },
  },

  // ───────────────────────── Bags ─────────────────────────
  {
    id: 'zip-pouch',
    name: 'Lined zip pouch',
    category: 'Bags',
    difficulty: 2,
    time: '1 hour',
    summary: 'A fully lined pouch for makeup, pencils or chargers.',
    inputs: [
      { key: 'w', label: 'Finished width', default: 22, min: 12, max: 35 },
      { key: 'h', label: 'Finished height', default: 15, min: 8, max: 30 },
    ],
    compute: ({ w, h }, f) => {
      const sa = 1
      const shape = { kind: 'rect' as const, w: w + 2 * sa, h: h + 2 * sa }
      return {
        pieces: [
          { name: 'Outer', cut: 'Cut 2', count: 2, shape },
          { name: 'Lining', cut: 'Cut 2', count: 2, shape },
        ],
        materials: [
          'Outer: canvas, denim or quilting cotton. Lining: cotton. The layout assumes one fabric.',
          `Nylon (coil) zip at least ${f(w + 5)} long. You stitch across it, so not metal.`,
          'Zipper foot, matching thread',
        ],
        steps: [
          'Lay one outer right side up. Put the zip face down on top, its tape edge along the top edge. Put a lining on top, right side down, edges matched. Pin.',
          'With a zipper foot, stitch close to the zip teeth through all layers. Stop with the needle down partway to slide the zip pull past the foot.',
          'Fold the outer and lining back from the zip, wrong sides together. Press and topstitch close to the fold.',
          'Repeat on the other side of the zip with the other outer and lining.',
          'Open the zip halfway. You turn it through here, so don\'t skip this.',
          'Open everything out: outers right sides together, linings right sides together, zip teeth pointing towards the lining. Pin.',
          `Stitch all round ${f(sa)} from the edge, slowly over the zip ends, leaving a ${f(8)} gap in the lining's bottom edge.`,
          'Trim the zip ends and corners. Turn right side out through the gap.',
          'Press the gap edges in and edgestitch the gap closed by machine. Push the lining inside.',
        ],
        formulas: [`Each piece = finished size + ${f(sa)} seam allowance on every edge.`],
      }
    },
  },
  {
    id: 'drawstring-backpack',
    name: 'Drawstring backpack',
    category: 'Bags',
    difficulty: 1,
    time: '1 hour',
    summary: 'Gym-sack style bag. The cords pull it shut and become the straps.',
    inputs: [
      { key: 'w', label: 'Finished width', default: 35, min: 25, max: 50 },
      { key: 'h', label: 'Finished height', default: 42, min: 30, max: 55 },
    ],
    compute: ({ w, h }, f) => {
      const casing = 3.5 // 1 cm + 2.5 cm channel
      const opening = 6
      const pw = w + 2 * SA
      const ph = h + SA + casing
      const cord = 2 * w + 2 * h + 20
      return {
        pieces: [{ name: 'Bag', cut: 'Cut 2', count: 2, shape: { kind: 'rect', w: pw, h: ph } }],
        materials: [
          'Canvas, cotton drill or ripstop',
          `2 cords, each ${f(cord)} long, about 6 mm (¼") thick`,
          'Safety pin, strong thread',
        ],
        steps: [
          `Pin the pieces right sides together. Stitch the two sides only (not the bottom), ${f(SA)} from the edge, leaving the top ${f(opening)} of each side open.`,
          'Finish the side seams and press them open, including the open parts. Stitch the seam allowances flat around each opening.',
          `Casing: fold the top edge ${f(1)} to the wrong side, then ${f(2.5)}. Stitch close to the lower fold all the way round.`,
          'Thread one cord in at the left opening, round through both channels and back out of the left opening. Thread the other from the right opening the same way.',
          'Turn the bag wrong side out. Reach inside and pull both left cord ends down to the bottom left corner. Poke them out through the open bottom edge by 2 cm. Do the same on the right. Check the cords aren\'t twisted.',
          `Pin the bottom edge closed and stitch it ${f(SA)} from the edge, catching the cords in the corners. Stitch over each cord 3 times for strength. Finish the seam.`,
          'Turn right side out.',
        ],
        formulas: [
          'Width = finished width + 2 seam allowances.',
          `Height = finished height + bottom seam allowance + casing (${f(1)} + ${f(2.5)}).`,
          `Each cord goes round the bag (2 × width), down both sides to a corner (2 × height), plus ${f(20)} to anchor.`,
        ],
      }
    },
  },

  // ─────────────────────── Clothing ───────────────────────
  {
    id: 'half-apron',
    name: 'Waist apron',
    category: 'Clothing',
    difficulty: 2,
    time: '1.5 hours',
    summary: 'Flat-front half apron with a waistband and long ties.',
    inputs: [
      { key: 'w', label: 'Apron width', default: 60, min: 40, max: 90 },
      { key: 'l', label: 'Apron length', default: 45, min: 25, max: 70, hint: 'Below the waistband' },
      { key: 'tie', label: 'Tie length (each)', default: 75, min: 40, max: 100 },
    ],
    compute: ({ w, l, tie }, f) => {
      const side = 2 // 1 cm + 1 cm
      const bottom = 4 // 1 cm + 3 cm
      const band = 4 // finished waistband height
      const tieW = 8 // folded in four = 2 cm
      return {
        pieces: [
          { name: 'Apron', cut: 'Cut 1', count: 1, shape: { kind: 'rect', w: w + 2 * side, h: l + bottom + SA } },
          { name: 'Waistband', cut: 'Cut 1', count: 1, shape: { kind: 'rect', w: w + 2 * SA, h: 2 * band + 2 * SA, grain: 'horizontal' } },
          { name: 'Tie', cut: 'Cut 2', count: 2, shape: { kind: 'rect', w: tie + SA, h: tieW, grain: 'horizontal' } },
        ],
        materials: ['Cotton drill, canvas, denim or linen', 'Matching thread'],
        steps: [
          `Hem the apron sides: fold ${f(1)} to the wrong side, then ${f(1)}, and stitch. Hem the bottom: fold ${f(1)}, then ${f(3)}, and stitch.`,
          `Ties: fold ${f(1)} in at one short end of each tie. Press each tie in half lengthwise, open, press both long edges to the centre, fold again (${f(tieW / 4)} wide). Edgestitch all round the folded end and open side.`,
          `Waistband: press it in half lengthwise, wrong sides together. Open it and press one long edge ${f(SA)} to the wrong side.`,
          `Pin the unpressed edge of the band to the apron top, right sides together. The band sticks out ${f(SA)} past the apron at each end. Stitch ${f(SA)} from the edge.`,
          `Fold the band in half lengthwise, right sides together. Slip the raw end of a tie between the layers at each end, pointing inwards and centred. Stitch each band end ${f(SA)} from the edge, through the tie. Trim the corners.`,
          'Turn the band right side out, pulling the ties out. The pressed edge now covers the seam on the back of the apron. Pin it.',
          'From the front, edgestitch all round the waistband. This closes the back and holds the ties.',
        ],
        formulas: [
          `Apron width = finished width + 2 side hems (${f(side)} each). Length = finished length + bottom hem (${f(bottom)}) + top seam allowance.`,
          `Waistband = apron width + 2 seam allowances, by 2 × ${f(band)} finished height + 2 seam allowances.`,
          `Tie = finished length + seam allowance (where it is caught in the band). ${f(tieW)} folded in four = ${f(tieW / 4)}.`,
        ],
      }
    },
  },

  // ────────────────────── Accessories ─────────────────────
  {
    id: 'infinity-scarf',
    name: 'Infinity scarf',
    category: 'Accessories',
    difficulty: 1,
    time: '45 min',
    summary: 'A loop scarf with no ends, sewn into a tube and closed by machine.',
    inputs: [
      { key: 'loop', label: 'Loop length', default: 150, min: 90, max: 180, hint: 'All the way round. 150 cm wraps twice.' },
      { key: 'w', label: 'Finished width', default: 30, min: 15, max: 45 },
    ],
    compute: ({ loop, w }, f) => {
      const cutW = 2 * w + 2 * SA
      const cutL = loop + 2 * SA
      return {
        pieces: [{ name: 'Scarf', cut: 'Cut 1', count: 1, shape: { kind: 'rect', w: cutW, h: cutL } }],
        materials: ['Soft drapey fabric: jersey, viscose, cotton voile or flannel', 'Matching thread (ballpoint needle for jersey)'],
        steps: [
          `Fold the scarf in half lengthwise, right sides together. Stitch the long edge ${f(SA)} from the edge to make a tube. Leave it inside out.`,
          'Reach into the tube, grab the far end and pull it through until both open ends meet, right sides together, with the seams lined up.',
          `Stitch round these ends ${f(SA)} from the edge, leaving a ${f(8)} gap.`,
          'Turn right side out through the gap.',
          'Fold the gap edges in and edgestitch the gap closed by machine. Press.',
        ],
        formulas: [
          'Width = 2 × finished width (it is folded double) + 2 seam allowances.',
          'Length = loop length + 2 seam allowances (for the join).',
        ],
      }
    },
  },
]
