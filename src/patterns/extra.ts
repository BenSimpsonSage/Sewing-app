import type { Pattern } from './types'

const SA = 1.5 // ≈ 5/8"

export const EXTRA_PATTERNS: Pattern[] = [
  // ───────────────────────── Home ─────────────────────────
  {
    id: 'pot-holder',
    name: 'Quilted pot holder',
    category: 'Kitchen',
    difficulty: 1,
    time: '45 min',
    summary: 'A heat-resistant square pot holder with a hanging loop.',
    inputs: [{ key: 's', label: 'Finished size', default: 20, min: 15, max: 25 }],
    compute: ({ s }, f) => {
      const sa = 1
      const sq = { kind: 'rect' as const, w: s + 2 * sa, h: s + 2 * sa }
      return {
        pieces: [
          { name: 'Front', cut: 'Cut 1', count: 1, shape: sq },
          { name: 'Back', cut: 'Cut 1', count: 1, shape: sq },
          { name: 'Loop', cut: 'Cut 1', count: 1, shape: { kind: 'rect', w: 12, h: 4, grain: 'horizontal' } },
          { name: 'Heat-resistant wadding', cut: 'Cut 1', count: 1, shape: sq, material: 'Insul-Bright or similar' },
          { name: 'Cotton wadding', cut: 'Cut 1', count: 1, shape: sq, material: '100% cotton wadding' },
        ],
        materials: [
          '100% cotton fabric. Polyester can melt near heat.',
          'Heat-resistant wadding (such as Insul-Bright) and 100% cotton wadding',
          'Matching thread. A walking foot helps.',
        ],
        steps: [
          `Loop: press the strip in half lengthwise, open, press both long edges to the centre and fold again (${f(1)} wide). Edgestitch the open side.`,
          'Stack, from the bottom: cotton wadding, heat-resistant wadding, back (right side up).',
          'Fold the loop in half. Lay it on one corner of the back with the raw ends at the corner and the loop pointing in towards the middle.',
          'Put the front on top, right side down. Pin through all layers.',
          `Stitch all round ${f(sa)} from the edge, leaving a ${f(8)} gap on one side. Backstitch at both ends of the gap.`,
          'Trim the wadding close to the stitching and trim the corners diagonally.',
          'Turn right side out between the front and back, so the wadding ends up inside. Push the corners out and press, folding the gap edges in.',
          `Topstitch all round ${f(0.5)} from the edge, which closes the gap. Then quilt diagonal lines about ${f(3)} apart through all layers.`,
        ],
        formulas: [`Every piece = finished size + ${f(sa)} seam allowance on each edge. The wadding is trimmed after sewing.`],
        tips: ['Use 100% cotton thread and fabric. Pot holders get close to heat.'],
      }
    },
  },
  {
    id: 'baby-blanket',
    name: 'Baby blanket',
    category: 'Baby & kids',
    difficulty: 1,
    time: '1.5 hours',
    summary: 'A soft two-layer blanket: cotton front, cosy fleece or minky back.',
    inputs: [
      { key: 'w', label: 'Finished width', default: 75, min: 50, max: 120, hint: 'Pram/cot size is 75 × 100 cm' },
      { key: 'h', label: 'Finished length', default: 100, min: 50, max: 150 },
    ],
    compute: ({ w, h }, f) => {
      const shape = { kind: 'rect' as const, w: w + 2 * SA, h: h + 2 * SA }
      return {
        pieces: [
          { name: 'Front', cut: 'Cut 1', count: 1, shape },
          { name: 'Back', cut: 'Cut 1', count: 1, shape, material: 'fleece or minky' },
        ],
        materials: [
          'Front: quilting cotton or cotton flannel',
          `Back: fleece or minky, ${f(w + 2 * SA)} × ${f(h + 2 * SA)}`,
          'Polyester thread, walking foot, ballpoint or stretch needle for minky',
        ],
        steps: [
          'Wash the cotton front first. Fleece and minky don\'t need it.',
          'Lay the back right side up and the front on top, right side down. Pin every 10 cm. Minky slides, so use plenty of pins or clips.',
          `With a walking foot, stitch all round ${f(SA)} from the edge, leaving a ${f(20)} gap on one side.`,
          'Trim the corners diagonally. Turn right side out through the gap and push the corners out.',
          'Press the cotton side only, with a cool iron. Minky melts under a hot iron. Fold the gap edges in.',
          `Topstitch all round ${f(1)} from the edge, which closes the gap.`,
        ],
        formulas: ['Each layer = finished size + 2 seam allowances in each direction.'],
        tips: ['Minky stretches one way. Pin it to the cotton without pulling, or the blanket will ripple.'],
      }
    },
  },
  {
    id: 'storage-basket',
    name: 'Fabric storage basket',
    category: 'Home',
    difficulty: 2,
    time: '1.5 hours',
    summary: 'A lined, stand-up box for shelves, toys or yarn.',
    inputs: [
      { key: 'w', label: 'Width', default: 25, min: 10, max: 40 },
      { key: 'd', label: 'Depth', default: 25, min: 10, max: 40 },
      { key: 'h', label: 'Height', default: 20, min: 10, max: 35 },
    ],
    compute: ({ w, d, h }, f) => {
      const shape = { kind: 'rect' as const, w: w + d + 2 * SA, h: h + d / 2 + 2 * SA }
      return {
        pieces: [
          { name: 'Outer', cut: 'Cut 2', count: 2, shape },
          { name: 'Lining', cut: 'Cut 2', count: 2, shape, material: 'lining cotton' },
          { name: 'Stiffener', cut: 'Cut 2', count: 2, shape, material: 'heavy fusible interfacing or fusible foam' },
        ],
        materials: [
          'Outer: canvas, cotton drill or home-décor fabric',
          `Lining: cotton, 2 pieces ${f(shape.w)} × ${f(shape.h)}`,
          'Heavyweight fusible interfacing or fusible foam (such as Bosal or ByAnnie\'s) so it stands up',
          'Matching thread',
        ],
        steps: [
          'Iron the stiffener onto the wrong side of each outer piece.',
          `Pin the outers right sides together. Stitch both sides and the bottom ${f(SA)} from the edge. Press the seams open.`,
          `Box the corners: flatten each bottom corner so the side seam lies on the bottom seam, making a triangle. Draw a line across where it measures exactly ${f(d)} wide. Stitch on it and trim ${f(1)} beyond.`,
          `Make the lining the same way, but leave a ${f(12)} gap in the middle of its bottom seam.`,
          'Turn the outer right side out. Leave the lining wrong side out. Put the outer inside the lining, so they are right sides together. Match the side seams and pin round the top.',
          `Stitch round the top ${f(SA)} from the edge.`,
          'Pull the outer out through the gap in the lining. Edgestitch the gap closed by machine, then push the lining inside.',
          `Press the top edge and topstitch round it ${f(0.5)} from the edge. Fold the top down to make a cuff if you like.`,
        ],
        formulas: [
          'Width = basket width + depth + 2 seam allowances. Boxing the corners turns half the depth on each side into the basket sides.',
          'Height = basket height + half the depth (it becomes the base) + seam allowance at the bottom and the top.',
          `Box line = depth (${f(d)}) measured across the triangle.`,
        ],
      }
    },
  },

  // ───────────────────────── Bags ─────────────────────────
  {
    id: 'laptop-sleeve',
    name: 'Padded laptop sleeve',
    category: 'Bags',
    difficulty: 2,
    time: '1.5 hours',
    summary: 'A snug padded sleeve made to fit your laptop.',
    inputs: [
      { key: 'lw', label: 'Laptop width', default: 31, min: 18, max: 45, hint: 'Measure it closed' },
      { key: 'lh', label: 'Laptop depth (front to back)', default: 22, min: 12, max: 32 },
      { key: 't', label: 'Laptop thickness', default: 2, min: 0.5, max: 5 },
    ],
    compute: ({ lw, lh, t }, f) => {
      const ease = 2.5 // room for the padding
      const iw = lw + t + ease
      const ih = lh + t / 2 + ease
      const shape = { kind: 'rect' as const, w: iw + 2 * SA, h: ih + 2 * SA }
      return {
        pieces: [
          { name: 'Outer', cut: 'Cut 2', count: 2, shape },
          { name: 'Lining', cut: 'Cut 2', count: 2, shape, material: 'lining cotton' },
          { name: 'Padding', cut: 'Cut 2', count: 2, shape: { kind: 'rect', w: iw, h: ih }, material: 'fusible fleece' },
        ],
        materials: [
          'Outer: canvas, denim, waxed cotton or felt',
          `Lining: cotton, 2 pieces ${f(shape.w)} × ${f(shape.h)}`,
          'Fusible fleece or fusible foam for padding',
          'Matching thread',
        ],
        steps: [
          `Iron a padding piece onto the wrong side of each outer, centred so ${f(SA)} of fabric shows all round. This keeps bulk out of the seams.`,
          `Pin the outers right sides together. Stitch both sides and the bottom ${f(SA)} from the edge. Trim the corners.`,
          `Do the same with the lining, but leave a ${f(12)} gap in the bottom seam.`,
          'Turn the outer right side out. Leave the lining wrong side out. Put the outer inside the lining, right sides together, side seams matched. Pin round the top.',
          `Stitch round the top ${f(SA)} from the edge.`,
          'Pull everything out through the lining gap. Edgestitch the gap closed by machine and push the lining inside.',
          `Press and topstitch round the opening ${f(0.5)} from the edge.`,
        ],
        formulas: [
          `Inside width = laptop width + thickness (the sleeve wraps round it) + ${f(ease)} ease for the padding.`,
          `Inside height = laptop depth + half the thickness + ${f(ease)} ease.`,
          'Outer and lining = inside size + 2 seam allowances. The padding is cut to the inside size with no seam allowance.',
        ],
        tips: ['Before cutting, try the inside size with paper wrapped round the laptop.'],
      }
    },
  },
  {
    id: 'pencil-roll',
    name: 'Pencil roll',
    category: 'Baby & kids',
    difficulty: 2,
    time: '1 hour',
    summary: 'Roll-up case with a pocket for each pencil, tied with a ribbon.',
    inputs: [
      { key: 'n', label: 'Number of pencils', default: 12, min: 4, max: 36, kind: 'count' },
      { key: 'slot', label: 'Pocket width each', default: 3, min: 2, max: 5, hint: '3 cm fits pencils and crayons' },
      { key: 'len', label: 'Pencil length', default: 18, min: 8, max: 25 },
    ],
    compute: ({ n, slot, len }, f) => {
      const pencils = Math.round(n)
      const margin = 2
      const w = pencils * slot + 2 * margin
      const h = len + 4
      const pocket = Math.round(len * 0.55)
      const body = { kind: 'rect' as const, w: w + 2 * SA, h: h + 2 * SA }
      return {
        pieces: [
          { name: 'Outer', cut: 'Cut 1', count: 1, shape: body },
          { name: 'Lining', cut: 'Cut 1', count: 1, shape: body },
          { name: 'Pocket', cut: 'Cut 1', count: 1, shape: { kind: 'rect', w: w + 2 * SA, h: 2 * (pocket + SA), grain: 'horizontal' } },
        ],
        materials: ['Cotton canvas or quilting cotton (medium interfacing helps)', `Ribbon or cord, ${f(80)}`, 'Matching thread, chalk'],
        steps: [
          'Fold the pocket in half lengthwise, wrong sides together, and press. The fold is the top of the pocket.',
          `Lay the lining right side up. Put the pocket on it with its raw edges along the lining's bottom and sides. Stitch the pocket sides down ${f(0.5)} from the edge.`,
          'Fold the ribbon in half. Pin the fold to the middle of the right-hand short edge, with the ribbon lying in across the lining so it gets caught in the seam.',
          `Put the outer on top, right side down. Stitch all round ${f(SA)} from the edge, leaving a ${f(8)} gap in the top edge (above the pocket).`,
          'Trim the corners, turn right side out, push the corners out and press, folding the gap edges in.',
          `Topstitch all round ${f(0.5)} from the edge, which closes the gap.`,
          `Chalk a line on the pocket ${f(margin)} from the left edge, then one every ${f(slot)} after it. Stitch each line from the bottom up to the pocket top and backstitch there.`,
        ],
        formulas: [
          `Width = pencils × pocket width + ${f(margin)} at each end, + 2 seam allowances.`,
          `Height = pencil length + ${f(4)} so the tops are covered, + 2 seam allowances.`,
          `Pocket depth ≈ 55% of the pencil length (${f(pocket)}). Cut double because it's folded, plus seam allowance.`,
        ],
      }
    },
  },

  // ─────────────────────── Clothing ───────────────────────
  {
    id: 'ruana',
    name: 'Ruana wrap',
    category: 'Clothing',
    difficulty: 1,
    time: '1 hour',
    summary: 'An open-front wrap made from one rectangle. No fitting needed.',
    inputs: [
      { key: 'w', label: 'Width (side to side)', default: 140, min: 90, max: 150, hint: 'Most ruanas are 130–150 cm (50–60") wide' },
      { key: 'l', label: 'Length (front hem to back hem)', default: 150, min: 100, max: 200, hint: 'Goes over the shoulders' },
    ],
    compute: ({ w, l }, f) => {
      const hem = 2 // 1 cm + 1 cm
      return {
        pieces: [{ name: 'Ruana', cut: 'Cut 1', count: 1, shape: { kind: 'rect', w: w + 2 * hem, h: l + 2 * hem } }],
        materials: [
          'Fleece, boiled wool or felted knit (no hemming needed), or a soft woven like flannel or brushed cotton',
          'Matching thread',
        ],
        steps: [
          `Woven fabric: hem all four edges by folding ${f(1)} then ${f(1)} to the wrong side and stitching. Fleece or boiled wool: skip the hems, they won't fray.`,
          'Fold the ruana in half crosswise to find the middle, and mark the fold (this sits on your shoulders).',
          'Mark a line up the centre from the front edge to the middle fold. Cut along it. This is the front opening.',
          `Woven fabric: fold each cut edge ${f(0.75)} then ${f(0.75)} to the wrong side and stitch. Fleece: leave the edges.`,
          `Sew a short, wide zigzag bar across the top of the opening to stop it tearing. Make it ${f(1.5)} long and stitch over it twice.`,
        ],
        formulas: [`Cut = finished size + 2 × hem (${f(hem)}) each way. The opening is half the length.`],
        tips: ['Fleece doesn\'t fray, which makes it the easiest choice: no hems at all.'],
      }
    },
  },
]
