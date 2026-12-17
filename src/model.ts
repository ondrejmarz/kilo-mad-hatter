export type Locale = 'cs' | 'en' | 'de'
export type Mode = 'weight' | 'reps' | 'weightedBody' | 'time' | 'distance'
export type Sex = 'male' | 'female'
export interface Profile {
  locale: Locale
  sex: Sex | null
  birthYear: number | null
  radar: string[]
}
export interface BodyWeight {
  id: string
  date: string
  kg: number
}
export interface Exercise {
  id: string
  name: string
  mode: Mode
  goal?: number
  parentId?: string
  archived?: boolean
}
export interface Entry {
  id: string
  exerciseId: string
  date: string | null
  createdAt: number
  standardVersion?: string
  sets: number
  reps: number | null
  kg: number | null
  rpe: number | null
  seconds: number | null
  metres: number | null
  bodyKg: number | null
  sex: Sex | null
}
export const core = ['bench', 'squat', 'deadlift'] as const
export const optional = [
  'military',
  'pullup',
  'pushup',
  'dip',
  'incline',
  'rdl',
  'row',
  'curl',
  'legpress',
] as const
