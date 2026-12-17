import { core, type Entry, type Exercise, type Sex, type Mode } from '../model'

export function estimate(kg: number, reps: number, rpe: number | null = null) {
  const n = reps + (10 - (rpe ?? 10))
  return { n, e1rm: n === 1 ? kg : kg * (1 + n / 30), lowAccuracy: n > 10 }
}

export type Thresholds = readonly [number, number, number, number, number]
export interface Standard {
  source: string
  version: string
  exerciseId: string
  sex: Sex
  metric: 'e1rmKg' | 'reps' | 'addedKg'
  rows: readonly { bodyKg: number; thresholds: Thresholds }[]
}
export interface Catalog {
  tables: readonly Standard[]
  versionFor: (entry: Entry) => string | undefined
}

const names = ['Beginner', 'Novice', 'Intermediate', 'Advanced', 'Elite'] as const
const grades = ['I', 'II', 'III', 'IV', 'V'] as const

export function rank(value: number, t: Thresholds) {
  if (
    !Number.isFinite(value) ||
    t.length !== 5 ||
    t.some((x, i) => !Number.isFinite(x) || (i > 0 && x < t[i - 1]) || (x === t[i - 1] && x !== 0))
  )
    throw new RangeError('Invalid score or thresholds')
  if (value < t[0]) {
    const progress = t[0] > 0 ? Math.max(0, value / t[0]) : 0
    return {
      league: null,
      grade: null,
      progress,
      next: t[0],
      remaining: t[0] - value,
      radar: progress / 5,
    }
  }
  for (let i = 0; i < 4; i++) {
    const span = t[i + 1] - t[i]
    if (value >= t[i + 1]) continue
    let start = t[i]
    for (let j = 0; j < 5; j++) {
      const next = j === 4 ? t[i + 1] : t[i] + (span * (j + 1)) / 5
      if (value < next) {
        const progress = (value - start) / (next - start)
        return {
          league: names[i],
          grade: grades[j],
          progress,
          next,
          remaining: next - value,
          radar: (i + 1 + (j + progress) / 5) / 5,
        }
      }
      start = next
    }
  }
  return { league: names[4], grade: null, progress: 1, next: null, remaining: 0, radar: 1 }
}

function interpolate(rows: Standard['rows'], kg: number): Thresholds | null {
  const i = rows.findIndex((r) => r.bodyKg >= kg)
  if (i < 0) return null
  const b = rows[i]
  if (b.bodyKg === kg) return b.thresholds
  if (!i) return null
  const a = rows[i - 1]
  const f = (kg - a.bodyKg) / (b.bodyKg - a.bodyKg)
  const at = (k: number) => a.thresholds[k] + f * (b.thresholds[k] - a.thresholds[k])
  return [at(0), at(1), at(2), at(3), at(4)]
}

function performance(mode: Mode, e: Entry) {
  switch (mode) {
    case 'weight':
      return estimate(e.kg!, e.reps!, e.rpe).e1rm
    case 'reps':
      return e.reps!
    case 'weightedBody':
      return e.kg!
    case 'time':
      return e.seconds!
    case 'distance':
      return e.metres!
  }
}

export function evaluateEntry(mode: Mode, e: Entry, catalog?: Catalog) {
  const metric =
    mode === 'weight' ? 'e1rmKg' : mode === 'reps' ? 'reps' : mode === 'weightedBody' ? 'addedKg' : null
  if (!metric) return 'unsupported'
  if (!e.sex) return 'missingSex'
  if (!e.bodyKg) return 'missingBodyWeight'
  if (!catalog) return 'missingStandard'
  const version = catalog.versionFor(e)
  if (!version) return 'missingVersion'
  const table = catalog.tables.find(
    (t) =>
      t.exerciseId === e.exerciseId &&
      t.version === version &&
      t.sex === e.sex &&
      t.metric === metric &&
      t.source.trim(),
  )
  if (!table) return 'missingStandard'
  const thresholds = interpolate(table.rows, e.bodyKg)
  if (!thresholds) return 'outsideRange'
  const value = performance(mode, e)
  return { ...rank(value, thresholds), value, metric, version, source: table.source, entryId: e.id }
}

export type Rating = Exclude<ReturnType<typeof evaluateEntry>, string>
const max = (a: number | null, b: number) => (a === null ? b : Math.max(a, b))
export function inFormWindow(date: string | null, today: string) {
  if (!date || date > today) return false
  // ISO dates at UTC midnight serve as calendar ordinals, independent of DST.
  return Date.parse(today) - Date.parse(date) < 90 * 86400000
}

export function summarize(ex: Exercise, entries: readonly Entry[], today: string, catalog?: Catalog) {
  const days = new Map<string, { sets: number; volume: number | null; e1rm: number | null }>()
  const byReps = new Map<number, number>()
  const ratings = new Map<string, ReturnType<typeof evaluateEntry>>()
  let history: Rating | null = null,
    form: Rating | null = null
  let best: number | null = null,
    heaviest: number | null = null,
    dailyVolume: number | null = null
  for (const e of entries) {
    if (e.exerciseId !== ex.id) continue
    const value = performance(ex.mode, e)
    best = max(best, value)
    const rating = evaluateEntry(ex.mode, e, catalog)
    ratings.set(e.id, rating)
    if (typeof rating !== 'string') {
      if (!history || history.radar < rating.radar) history = rating
      if (inFormWindow(e.date, today) && (!form || form.radar < rating.radar)) form = rating
    }
    if (ex.mode === 'weight' || ex.mode === 'weightedBody') {
      heaviest = max(heaviest, e.kg!)
      byReps.set(e.reps!, max(byReps.get(e.reps!) ?? null, e.kg!))
    }
    if (!e.date) continue
    const day = days.get(e.date) ?? { sets: 0, volume: null, e1rm: null }
    day.sets += e.sets
    if (ex.mode === 'weight') {
      day.e1rm = max(day.e1rm, value)
      day.volume = (day.volume ?? 0) + e.sets * e.reps! * e.kg!
      dailyVolume = max(dailyVolume, day.volume)
    }
    days.set(e.date, day)
  }
  return {
    best,
    heaviest,
    byReps,
    dailyVolume,
    days: new Map([...days].sort(([a], [b]) => a.localeCompare(b))),
    ratings,
    history,
    form,
    goalPercent: ex.goal && ex.goal > 0 && best !== null ? (best / ex.goal) * 100 : null,
  }
}

export function overview(
  exercises: readonly Exercise[],
  entries: readonly Entry[],
  today: string,
  catalog?: Catalog,
) {
  const activity = new Map<string, number>()
  const groups = new Map<string, Entry[]>()
  for (const e of entries) {
    if (e.date) activity.set(e.date, (activity.get(e.date) ?? 0) + e.sets)
    const group = groups.get(e.exerciseId) ?? []
    group.push(e)
    groups.set(e.exerciseId, group)
  }
  const summaries = new Map<string, ReturnType<typeof summarize>>()
  let history: Rating | null = null,
    form: Rating | null = null
  let sum = 0
  const included = new Set<string>()
  for (const ex of exercises) {
    const s = summarize(ex, groups.get(ex.id) ?? [], today, catalog)
    summaries.set(ex.id, s)
    if (s.history && (!history || s.history.radar > history.radar)) history = s.history
    if (s.form && (!form || s.form.radar > form.radar)) form = s.form
    if (
      !ex.parentId &&
      ex.mode === 'weight' &&
      core.some((id) => id === ex.id) &&
      s.best !== null &&
      !included.has(ex.id)
    ) {
      sum += s.best
      included.add(ex.id)
    }
  }
  const missing = core.filter((id) => !included.has(id))
  return { summaries, activity, history, form, missing, estimatedTotal: missing.length ? null : sum }
}
