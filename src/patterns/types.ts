// All lengths are stored and calculated in centimetres.
// They are only converted to inches for display.

export type Shape =
  | { kind: 'rect'; w: number; h: number; grain?: 'vertical' | 'horizontal' }
  | { kind: 'quarterRing'; inner: number; outer: number }
  /** Isosceles triangle, point down: w = top edge, h = top edge to point. */
  | { kind: 'triangle'; w: number; h: number }

export interface Piece {
  name: string
  cut: string
  count: number
  shape: Shape
  /** Cut from something other than the main fabric (lining, wadding…). Left out of the fabric layout. */
  material?: string
}

export type MeasurementKey = 'waist' | 'hip'
export type Measurements = Partial<Record<MeasurementKey, number>>

export interface PatternInput {
  key: string
  label: string
  default: number
  min: number
  max: number
  kind?: 'length' | 'ratio' | 'count'
  measurement?: MeasurementKey
  hint?: string
}

export interface PatternResult {
  pieces: Piece[]
  materials: string[]
  steps: string[]
  formulas: string[]
  tips?: string[]
  warnings?: string[]
}

export type Category = 'Home' | 'Kitchen' | 'Bags' | 'Clothing' | 'Accessories' | 'Baby & kids'

export interface Pattern {
  id: string
  name: string
  category: Category
  difficulty: 1 | 2 | 3
  time: string
  summary: string
  inputs: PatternInput[]
  compute: (v: Record<string, number>, f: (cm: number) => string) => PatternResult
}
