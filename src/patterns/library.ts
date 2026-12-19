import type { Pattern } from './types'
import { MORE_PATTERNS } from './more.ts'
import { EXTRA_PATTERNS } from './extra.ts'
import { SIMPLE_PATTERNS } from './simple.ts'

// Seam allowance used on every seam unless a pattern says otherwise (≈ 5/8").
const SA = 1.5

const BASE_PATTERNS: Pattern[] = [
  // ───────────────────────── Home ─────────────────────────
  {
    id: 'envelope-cushion',
    name: 'Envelope cushion cover',
    category: 'Home',
    difficulty: 1,
    time: '1 hour',
    summary: 'A zip-free cushion cover with an overlapping opening at the back.',
    inputs: [
      { key: 'w', label: 'Cushion width', default: 45, min: 20, max: 100 },
      { key: 'h', label: 'Cushion height', default: 45, min: 20, max: 100 },
    ],
    compute: ({ w, h }, f) => {
      const overlap = 10
      const hem = 4 // 1 cm turned under + 3 cm hem
      const frontW = w + 2 * SA
      const frontH = h + 2 * SA
      const backH = h / 2 + overlap / 2 + SA + hem
      return {
        pieces: [
          { name: 'Front', cut: 'Cut 1', count: 1, shape: { kind: 'rect', w: frontW, h: frontH } },
          { name: 'Back', cut: 'Cut 2', count: 2, shape: { kind: 'rect', w: frontW, h: backH } },
        ],
        materials: [
          'Cotton, linen or home-décor fabric',
          'Matching thread',
          `Cushion pad, ${f(w)} × ${f(h)}`,
        ],
        steps: [
          'Cut 1 front and 2 backs with the edges on the straight grain.',
          `Hem one long edge of each back: fold ${f(1)} to the wrong side and press, fold another ${f(3)} and press, then stitch close to the inner fold.`,
          'Lay the front right side up. Place one back on top, right side down, with its raw edge along the top edge. The hem points to the middle.',
          'Place the second back the same way along the bottom edge. The two hems overlap in the middle.',
          `Pin, then stitch all the way round ${f(SA)} from the edge.`,
          'Trim the corners diagonally (not through the stitching). Finish the raw edges with zigzag or an overlocker.',
          'Turn right side out through the opening, push the corners out, press, and insert the cushion.',
        ],
        formulas: [
          `Seam allowance is ${f(SA)} on every seam.`,
          'Front = cushion width + 2 seam allowances, by cushion height + 2 seam allowances.',
          `Each back = half the cushion height + half the overlap (${f(overlap / 2)}) + seam allowance + hem (${f(hem)}).`,
          `The backs overlap by ${f(overlap)}, so together they cover exactly the cushion height.`,
        ],
        tips: [`For a plumper cushion, enter a size about ${f(2)} smaller than the pad.`],
      }
    },
  },
  {
    id: 'napkins',
    name: 'Cloth napkins',
    category: 'Kitchen',
    difficulty: 1,
    time: '20 min each',
    summary: 'Square napkins with a neat double-fold hem and mitred corners.',
    inputs: [
      { key: 'size', label: 'Finished size', default: 45, min: 25, max: 60 },
      { key: 'count', label: 'How many', default: 4, min: 1, max: 12, kind: 'count' },
    ],
    compute: ({ size, count }, f) => {
      const hem = 2 // 1 cm + 1 cm double fold
      const cut = size + 2 * hem
      const n = Math.round(count)
      return {
        pieces: [{ name: 'Napkin', cut: `Cut ${n}`, count: n, shape: { kind: 'rect', w: cut, h: cut } }],
        materials: [
          'Cotton or linen washes and presses best',
          'Matching thread',
        ],
        steps: [
          'Wash and press the fabric before cutting, because cotton and linen shrink.',
          'Cut the squares on the straight grain. Pulling a thread across the fabric shows you the grain line.',
          `Press ${f(1)} to the wrong side on all four edges. Then press another ${f(1)} over on all four edges.`,
          'Mitre each corner: unfold the second fold, then fold the corner tip in diagonally so the fold passes through the point where the creases cross. Refold the edges and they meet in a neat diagonal.',
          'Stitch close to the inner fold all the way round, pivoting at the corners.',
          'Press.',
        ],
        formulas: [
          `Cut size = finished size + 2 × hem (${f(hem)} each side: ${f(1)} + ${f(1)}).`,
        ],
      }
    },
  },

  // ───────────────────────── Bags ─────────────────────────
  {
    id: 'drawstring-bag',
    name: 'Drawstring bag',
    category: 'Bags',
    difficulty: 1,
    time: '45 min',
    summary: 'Lined-channel bag with two cords that pull closed from both sides.',
    inputs: [
      { key: 'w', label: 'Finished width', default: 25, min: 10, max: 60 },
      { key: 'h', label: 'Finished height', default: 30, min: 10, max: 60 },
    ],
    compute: ({ w, h }, f) => {
      const casing = 3.5 // 1 cm turned under + 2.5 cm channel
      const opening = 6
      const pw = w + 2 * SA
      const ph = h + SA + casing
      const cord = 2 * w + 30
      return {
        pieces: [{ name: 'Bag', cut: 'Cut 2', count: 2, shape: { kind: 'rect', w: pw, h: ph } }],
        materials: [
          'Cotton, canvas or any firm woven fabric',
          `2 cords, each ${f(cord)} long, up to 6 mm (¼") thick`,
          'Safety pin, matching thread',
        ],
        steps: [
          `Pin the two pieces right sides together. Mark both side edges ${f(opening)} down from the top.`,
          `Stitch ${f(SA)} from the edge: up one side from the bottom to the mark, back down to the bottom, across the bottom, and up the other side to its mark. Leave the top ${f(opening)} of each side open.`,
          'Finish the seams and press them open, including the open part. Stitch the seam allowances flat around each opening so the raw edges are covered.',
          `Casing: fold the top edge ${f(1)} to the wrong side and press, then fold ${f(2.5)} and press. Stitch close to the lower fold all the way round. Each side opening is now the end of a channel.`,
          'Turn the bag right side out and press.',
          'With a safety pin, thread one cord in at the left opening, all the way round through both channels and back out of the left opening. Thread the second cord the same way from the right. Knot each pair of ends.',
        ],
        formulas: [
          'Width = finished width + 2 seam allowances.',
          `Height = finished height + bottom seam allowance + casing (${f(1)} + ${f(2.5)}).`,
          `Each cord goes once round the bag (2 × width) plus ${f(30)} for knotting.`,
        ],
      }
    },
  },
  {
    id: 'tote-bag',
    name: 'Boxed tote bag',
    category: 'Bags',
    difficulty: 2,
    time: '1.5 hours',
    summary: 'Sturdy everyday tote with a flat base and shoulder straps.',
    inputs: [
      { key: 'w', label: 'Finished width', default: 38, min: 20, max: 60 },
      { key: 'h', label: 'Finished height', default: 40, min: 20, max: 60 },
      { key: 'd', label: 'Base depth', default: 10, min: 0, max: 20, hint: '0 for a flat bag' },
      { key: 'strap', label: 'Strap length', default: 60, min: 30, max: 120, hint: '60 cm (24") sits on the shoulder' },
    ],
    compute: ({ w, h, d, strap }, f) => {
      const hem = 4 // 1 cm + 3 cm
      const strapCutW = 10
      const tuck = 2.5
      const mainW = w + d + 2 * SA
      const mainH = h + d / 2 + SA + hem
      const strapL = strap + 2 * tuck
      return {
        pieces: [
          { name: 'Main', cut: 'Cut 2', count: 2, shape: { kind: 'rect', w: mainW, h: mainH } },
          { name: 'Strap', cut: 'Cut 2', count: 2, shape: { kind: 'rect', w: strapL, h: strapCutW, grain: 'horizontal' } },
        ],
        materials: [
          'Medium to heavy fabric: canvas, denim or cotton drill',
          'Strong polyester thread, denim needle (size 100/16)',
        ],
        steps: [
          `Straps: press each strip in half lengthwise, open it, press both long edges to the centre crease, then fold in half again. It is now ${f(strapCutW / 4)} wide. Stitch close to both long edges.`,
          `Pin the main pieces right sides together. Stitch both sides and the bottom ${f(SA)} from the edge. Finish the seams and press them open.`,
          ...(d > 0
            ? [
                `Box the corners: at each bottom corner, flatten the bag so the side seam lies on top of the bottom seam, making a triangle. Draw a line across the triangle where it measures exactly ${f(d)} wide (${f(d / 2)} from the tip). Stitch on the line and trim ${f(1)} beyond it.`,
              ]
            : []),
          `Top hem: fold ${f(1)} to the wrong side and press, then fold ${f(3)} and press.`,
          `Tuck ${f(tuck)} of each strap end under the hem. On each side of the bag, place the two ends ${f(d / 2 + w / 4)} in from the side seams. Check the strap isn't twisted.`,
          'Stitch the hem close to its lower fold, then again close to the top edge. Sew a box with a cross through each strap end for strength.',
          'Turn right side out and press.',
        ],
        formulas: [
          'Main width = bag width + base depth + 2 seam allowances. Boxing the corners takes half the depth from each side.',
          `Main height = bag height + half the depth (it folds under to form the base) + bottom seam allowance + top hem (${f(hem)}).`,
          `Strap = finished length + ${f(tuck)} tucked under at each end. ${f(strapCutW)} folded in four gives ${f(strapCutW / 4)}.`,
        ],
      }
    },
  },

  // ─────────────────────── Clothing ───────────────────────
  {
    id: 'gathered-skirt',
    name: 'Elastic-waist gathered skirt',
    category: 'Clothing',
    difficulty: 2,
    time: '2 hours',
    summary: 'Simple pull-on skirt made from rectangles, with no zip or pattern paper needed.',
    inputs: [
      { key: 'waist', label: 'Waist', default: 76, min: 50, max: 150, measurement: 'waist', hint: 'Around your natural waist' },
      { key: 'hip', label: 'Hip', default: 100, min: 70, max: 170, measurement: 'hip', hint: 'Around the fullest part' },
      { key: 'length', label: 'Skirt length', default: 60, min: 30, max: 110, hint: 'From waist to hem' },
      { key: 'fullness', label: 'Fullness', default: 1.5, min: 1.2, max: 2, kind: 'ratio', hint: '1.5 = soft gathers, 2 = very full' },
    ],
    compute: ({ waist, hip, length, fullness }, f) => {
      const casing = 4 // 1 cm turn-under + 3 cm channel for 2.5 cm elastic
      const hem = 3 // 1 cm + 2 cm
      const total = hip * fullness
      const panels = total / 2 + 2 * SA > 145 ? 4 : 2
      const panelW = total / panels + 2 * SA
      const panelH = length + casing + hem
      const elastic = waist - 5 + 2.5
      return {
        pieces: [{ name: 'Skirt panel', cut: `Cut ${panels}`, count: panels, shape: { kind: 'rect', w: panelW, h: panelH } }],
        materials: [
          'Light to medium fabric that drapes: cotton lawn, viscose, linen',
          `Elastic 2.5 cm (1") wide, ${f(elastic)} long`,
          'Safety pin, matching thread',
        ],
        steps: [
          `Pin the panels right sides together along their side edges to make a loop. Stitch ${f(SA)} from the edge, finish the seams and press them open.`,
          `Casing: fold the top edge ${f(1)} to the wrong side and press, then fold ${f(3)} and press. Stitch close to the lower fold, leaving a ${f(5)} gap at a side seam.`,
          `Pin a safety pin to one end of the elastic and thread it through the casing without twisting it. Overlap the ends by ${f(2.5)} and zigzag firmly.`,
          'Stitch the gap closed. Spread the gathers evenly. Stitching straight down through each side seam stops the elastic rolling.',
          'Try it on and check the length.',
          `Hem: fold ${f(1)} to the wrong side, then ${f(2)}, press and stitch close to the inner fold.`,
        ],
        formulas: [
          'Width around the hem = hip × fullness. A skirt cut from hip (not waist) always pulls on over your hips.',
          `Split into ${panels} panels, each with 2 seam allowances added.`,
          `Panel height = skirt length + casing (${f(casing)}) + hem (${f(hem)}).`,
          `Elastic = waist − ${f(5)} for a snug fit + ${f(2.5)} overlap to join.`,
        ],
        tips: ['Before cutting the elastic, wrap it around your waist to check the fit. Elastics stretch differently.'],
      }
    },
  },
  {
    id: 'circle-skirt',
    name: 'Full circle skirt',
    category: 'Clothing',
    difficulty: 2,
    time: '2.5 hours',
    summary: 'A swishy one-piece circle skirt with an elastic waistband.',
    inputs: [
      { key: 'waist', label: 'Waist', default: 76, min: 50, max: 150, measurement: 'waist', hint: 'Around your natural waist' },
      { key: 'hip', label: 'Hip', default: 100, min: 70, max: 170, measurement: 'hip', hint: 'Around the fullest part' },
      { key: 'length', label: 'Skirt length', default: 50, min: 20, max: 80, hint: 'From waist to hem' },
    ],
    compute: ({ waist, hip, length }, f) => {
      const hem = 1.5 // narrow double hem
      const opening = hip + 4 // waist edge must pull over the hips
      const r = opening / (2 * Math.PI)
      const inner = r - SA
      const outer = r + length + hem
      const bandW = 2 * 3 + 2 * SA // 3 cm finished band (2.5 cm elastic + ease), folded double
      const bandL = opening + 2 * SA
      const elastic = waist - 5 + 2.5
      return {
        pieces: [
          { name: 'Skirt', cut: 'Cut 1 on a quarter fold', count: 1, shape: { kind: 'quarterRing', inner, outer } },
          { name: 'Waistband', cut: 'Cut 1', count: 1, shape: { kind: 'rect', w: bandL, h: bandW, grain: 'horizontal' } },
        ],
        materials: [
          'Fabric with drape: cotton lawn, viscose, crepe',
          `Elastic 2.5 cm (1") wide, ${f(elastic)} long`,
          'Tape measure, chalk, safety pin, matching thread',
        ],
        steps: [
          'Fold the fabric in half selvedge to selvedge, then fold it again the other way, so there are 4 layers and one corner where all the folds meet.',
          `Hold the end of a tape measure on that corner. Swing the tape like a compass and mark ${f(inner)} from the corner every few centimetres. Join the marks into a quarter circle. Do the same at ${f(outer)}.`,
          'Cut along both curves through all 4 layers. Unfold it: it is a full ring.',
          `Waistband: stitch the short ends right sides together (${f(SA)}) into a loop and press open. Fold it in half lengthwise, wrong sides together, and press.`,
          `Pin both raw edges of the band to the skirt waist, right sides together, spreading the band evenly. Stitch ${f(SA)} from the edge, leaving a ${f(5)} gap. Finish the seam.`,
          `Thread the elastic through the band with a safety pin. Overlap the ends ${f(2.5)}, zigzag, and stitch the gap closed.`,
          'Hang the skirt for 24 hours. The bias parts stretch and drop.',
          `Try it on and have someone mark an even hem. Trim, then fold ${f(0.75)} twice and stitch.`,
        ],
        formulas: [
          `Waist opening = hip + ${f(4)} ease, so it pulls on without a zip. The elastic gathers it in.`,
          'Waist radius = opening ÷ 2π (circumference = 2π × radius).',
          `Inner cut radius = waist radius − seam allowance. The seam line sits ${f(SA)} outside the cut edge.`,
          `Outer cut radius = waist radius + skirt length + hem (${f(hem)}).`,
          'Fabric folded in four is half the width across, so the outer radius must fit in half the fabric width.',
        ],
        tips: ['Circle skirts use a lot of fabric. Try it in an old sheet first.'],
      }
    },
  },

  // ────────────────────── Accessories ─────────────────────
  {
    id: 'scrunchie',
    name: 'Scrunchie',
    category: 'Accessories',
    difficulty: 1,
    time: '15 min',
    summary: 'A classic hair scrunchie. A good way to use up scraps.',
    inputs: [],
    compute: (_v, f) => {
      const sa = 1
      return {
        pieces: [{ name: 'Strip', cut: 'Cut 1', count: 1, shape: { kind: 'rect', w: 56, h: 10, grain: 'horizontal' } }],
        materials: [
          `Fabric scrap ${f(56)} × ${f(10)}: silk, satin, velvet or cotton`,
          `Elastic 6–10 mm (¼–⅜") wide, ${f(20)} long`,
          'Safety pin, matching thread',
        ],
        steps: [
          `Fold the strip in half lengthwise, right sides together. Stitch the long edge ${f(sa)} from the edge to make a tube.`,
          'Turn the tube right side out using a safety pin.',
          'Pin the safety pin to the elastic and thread it through the tube. Hold the far end so it doesn\'t disappear inside.',
          `Overlap the elastic ends ${f(2)} and zigzag firmly.`,
          `Fold one raw end of the tube ${f(1)} inside itself and tuck the other end into it. Pin, then machine-stitch across close to the fold, bunching the rest of the scrunchie out of the way.`,
        ],
        formulas: [
          `The ${f(56)} strip is about 2.8 × the elastic length, which gives full gathers.`,
          `${f(10)} wide − 2 × ${f(sa)} seam, folded in half = ${f(4)} wide finished tube.`,
        ],
      }
    },
  },
]

export const CATEGORIES = ['Home', 'Kitchen', 'Bags', 'Clothing', 'Accessories', 'Baby & kids'] as const
export const DIFFICULTY = ['', 'Beginner', 'Easy', 'Intermediate'] as const

/** Every pattern, grouped by category, easiest first. */
export const PATTERNS: Pattern[] = [...BASE_PATTERNS, ...MORE_PATTERNS, ...EXTRA_PATTERNS, ...SIMPLE_PATTERNS].sort(
  (a, b) => CATEGORIES.indexOf(a.category) - CATEGORIES.indexOf(b.category) || a.difficulty - b.difficulty,
)
