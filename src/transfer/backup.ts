import { core, type Profile, type BodyWeight, type Exercise, type Entry } from '../model'
import { positive, validDate, validSnapshot, validPerformance } from './text'

export interface Data {
  profile: Profile | null
  exercises: Exercise[]
  weights: BodyWeight[]
  entries: Entry[]
}
export interface Backup extends Data {
  version: 1
}
function check(ok: unknown, path: string): asserts ok {
  if (!ok) throw Error('invalid-backup:' + path)
}
function shape(obj: object, required: string, optional = '') {
  const keys = required.split(' ')
  const allowed = new Set([...keys, ...(optional ? optional.split(' ') : [])])
  return (
    obj &&
    typeof obj === 'object' &&
    !Array.isArray(obj) &&
    keys.every((k) => Object.hasOwn(obj, k)) &&
    Object.keys(obj).every((k) => allowed.has(k))
  )
}
function id(s: string) {
  return (
    typeof s === 'string' &&
    s.trim() &&
    [...s].length <= 500 &&
    !/[/\x00-\x1f]|^\.{1,2}$|^__.*__$/.test(s) &&
    new TextEncoder().encode(s).length <= 1500
  )
}
function validate(b: Backup) {
  check(shape(b, 'version profile exercises weights entries') && b.version === 1, 'version')
  for (const k of ['exercises', 'weights', 'entries'] as const) {
    check(Array.isArray(b[k]), k)
    const seen = new Set<string>()
    for (const item of b[k]) {
      check(item && id(item.id) && !seen.has(item.id), k + '.id')
      seen.add(item.id)
    }
  }
  const modes = new Map<string, Exercise['mode']>(core.map((k) => [k, 'weight']))
  for (const x of b.exercises) {
    check(
      shape(x, 'id name mode', 'goal parentId archived') &&
        typeof x.name === 'string' &&
        x.name.trim() &&
        x.name.length <= 250 &&
        (x.archived === undefined || typeof x.archived === 'boolean') &&
        ['weight', 'reps', 'weightedBody', 'time', 'distance'].includes(x.mode) &&
        (!('goal' in x) || positive(x.goal)) &&
        (!('parentId' in x) || id(x.parentId!)) &&
        (!modes.has(x.id) || (x.mode === 'weight' && !x.parentId)),
      'exercises.' + x.id,
    )
    modes.set(x.id, x.mode)
  }
  const parents = new Map(b.exercises.map((x) => [x.id, x.parentId]))
  const done = new Set<string>()
  for (const x of b.exercises) {
    const path = new Set<string>()
    let current: string | undefined = x.id
    while (current && !done.has(current)) {
      check(modes.has(current) && !path.has(current), 'parentId.' + x.id)
      path.add(current)
      current = parents.get(current)
    }
    path.forEach((k) => done.add(k))
  }
  const p = b.profile
  if (p !== null) {
    check(
      shape(p, 'locale sex birthYear radar') &&
        ['cs', 'en', 'de'].includes(p.locale) &&
        [null, 'male', 'female'].includes(p.sex) &&
        (p.birthYear === null ||
          (Number.isInteger(p.birthYear) &&
            p.birthYear >= 1900 &&
            p.birthYear <= new Date().getFullYear())) &&
        Array.isArray(p.radar) &&
        p.radar.every((k) => modes.has(k)) &&
        new Set(p.radar).size === p.radar.length &&
        (p.radar.length === 0 || p.radar.length >= 3),
      'profile',
    )
  }
  for (const w of b.weights)
    check(shape(w, 'id date kg') && validDate(w.date) && positive(w.kg), 'weights.' + w.id)
  for (const e of b.entries) {
    const mode = modes.get(e.exerciseId)
    check(
      shape(
        e,
        'id exerciseId date createdAt sets reps kg rpe seconds metres bodyKg sex',
        'standardVersion',
      ) &&
        (!('standardVersion' in e) || id(e.standardVersion!)) &&
        mode &&
        e.createdAt <= 8640000000000000 &&
        Number.isSafeInteger(e.createdAt) &&
        e.createdAt >= 0 &&
        validSnapshot(e) &&
        validPerformance(mode, e),
      'entries.' + e.id,
    )
  }
  return b
}
export function exportJson({ profile, exercises, weights, entries }: Data) {
  return JSON.stringify(validate({ version: 1, profile, exercises, weights, entries }))
}
export function parseBackup(text: string): Backup {
  return validate(JSON.parse(text.replace(/^\uFEFF/, '')))
}
export type Conflict = {
  collection: keyof Data
  id: string | null
  reason: 'same' | 'different' | 'date'
}
function compare(a: object, b: object) {
  const canonical = (v: object) => JSON.stringify(v, Object.keys(v).sort())
  return canonical(a) === canonical(b) ? 'same' : 'different'
}
export function previewRestore(text: string, current: Data) {
  const backup = parseBackup(text)
  const conflicts: Conflict[] = []
  if (current.profile && backup.profile)
    conflicts.push({ collection: 'profile', id: null, reason: compare(current.profile, backup.profile) })
  for (const collection of ['exercises', 'weights', 'entries'] as const) {
    const local = new Map<string, object>()
    for (const item of current[collection]) local.set(item.id, item)
    for (const item of backup[collection]) {
      const match = local.get(item.id)
      if (match) conflicts.push({ collection, id: item.id, reason: compare(match, item) })
    }
  }
  const dates = new Map(current.weights.map((w) => [w.date, w.id]))
  for (const w of backup.weights) {
    if (dates.has(w.date) && dates.get(w.date) !== w.id)
      conflicts.push({ collection: 'weights', id: w.id, reason: 'date' })
    dates.set(w.date, w.id)
  }
  return { backup, conflicts }
}
