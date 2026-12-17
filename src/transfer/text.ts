import type { Exercise, Entry, Mode } from '../model'

type Performance = Pick<Entry, 'sets' | 'reps' | 'kg' | 'seconds' | 'metres' | 'rpe'>
type Snapshot = Pick<Entry, 'date' | 'sex' | 'bodyKg'>
export type Row = { line: number; raw: string } & (
  { error: 'format' | 'range' } | { value: Performance; duplicate: boolean }
)

export function positive(n: unknown): n is number {
  return typeof n === 'number' && Number.isFinite(n) && n > 0
}
export function validDate(s: unknown) {
  return (
    typeof s === 'string' &&
    /^[0-9]{4}-\d\d-\d\d$/.test(s) &&
    !s.startsWith('0000') &&
    Number.isFinite(Date.parse(s)) &&
    new Date(s).toISOString().slice(0, 10) === s
  )
}
export function validSnapshot(s: Snapshot) {
  return (
    (s.date === null || validDate(s.date)) &&
    (s.bodyKg === null || positive(s.bodyKg)) &&
    (s.sex === null || s.sex === 'male' || s.sex === 'female')
  )
}
export function validPerformance(mode: Mode, p: Performance) {
  const { sets, reps, kg, rpe, seconds, metres } = p
  if (!positive(sets) || !Number.isSafeInteger(sets)) return false
  if (rpe !== null && !(positive(rpe) && rpe >= 1 && rpe <= 10 && Number.isInteger(rpe * 2)))
    return false
  if (mode === 'time' || mode === 'distance')
    return (
      reps === null &&
      kg === null &&
      (mode === 'time' ? positive(seconds) && metres === null : positive(metres) && seconds === null)
    )
  return (
    seconds === null &&
    metres === null &&
    positive(reps) &&
    Number.isSafeInteger(reps) &&
    (mode === 'weight'
      ? positive(kg)
      : mode === 'weightedBody'
        ? kg !== 0 && Number.isFinite(kg)
        : kg === null)
  )
}

function key({ sets, reps, kg, rpe, seconds, metres }: Performance) {
  return JSON.stringify([sets, reps, kg, rpe, seconds, metres])
}
const pattern =
  /^(\d+)\s*[x×]\s*(\d+(?:[.,]\d+)?)(?:\s*([sm])|\s+([+-]?\d+(?:[.,]\d+)?))?(?:\s*@\s*(?:RPE\s*)?(\d+(?:[.,]\d+)?))?$/i
const numeric = (s: string) => Number(s.replace(',', '.'))

export function previewTxt(text: string, exercise: Exercise, existing: readonly Entry[] = []) {
  const { id, mode } = exercise
  const seen = new Set(existing.filter((e) => e.exerciseId === id).map(key))
  const rows: Row[] = []
  text.split(/\r\n?|\n/).forEach((raw, i) => {
    if (!raw.trim()) return
    const base = { raw, line: i + 1 }
    const m = pattern.exec(raw.trim())
    const unit = mode === 'time' ? 's' : mode === 'distance' ? 'm' : undefined
    if (!m || m[3]?.toLowerCase() !== unit || (!unit && /[.,]/.test(m[2]))) {
      rows.push({ ...base, error: 'format' })
      return
    }
    const n = numeric(m[2])
    const value = {
      sets: Number(m[1]),
      reps: unit ? null : n,
      kg: m[4] ? numeric(m[4]) : null,
      seconds: unit === 's' ? n : null,
      metres: unit === 'm' ? n : null,
      rpe: m[5] ? numeric(m[5]) : null,
    }
    if (!validPerformance(mode, value)) {
      rows.push({ ...base, error: 'range' })
      return
    }
    rows.push({ ...base, value, duplicate: seen.has(key(value)) })
    seen.add(key(value))
  })
  return { exerciseId: id, mode, rows }
}

export async function previewFile(file: Blob, exercise: Exercise, existing: readonly Entry[] = []) {
  return previewTxt(
    new TextDecoder('utf-8', { fatal: true }).decode(await file.arrayBuffer()),
    exercise,
    existing,
  )
}

export function confirmTxt(
  preview: ReturnType<typeof previewTxt>,
  selected: ReadonlySet<number>,
  snapshot: (line: number) => Partial<Snapshot> = () => ({}),
  newId: () => string = () => crypto.randomUUID(),
  now = Date.now(),
): Entry[] {
  return preview.rows.flatMap((row) => {
    if ('error' in row || !selected.has(row.line)) return []
    const { date = null, bodyKg = null, sex = null } = snapshot(row.line)
    const entry = {
      ...row.value,
      date,
      bodyKg,
      sex,
      id: newId(),
      exerciseId: preview.exerciseId,
      createdAt: now,
    }
    if (!validSnapshot(entry) || !validPerformance(preview.mode, entry))
      throw Error('invalid-line:' + row.line)
    return [entry]
  })
}

// Expand scientific notation so the output always matches the TXT grammar.
function decimal(n: number) {
  const [base, exp] = String(Math.abs(n)).split('e')
  if (!exp) return String(n)
  const digits = base.replace('.', '')
  const point = 1 + Number(exp)
  return (
    (n < 0 ? '-' : '') + (point <= 0 ? '0.' + '0'.repeat(-point) + digits : digits.padEnd(point, '0'))
  )
}
export function exportTxt(exercise: Exercise, entries: readonly Entry[]) {
  const text = entries
    .filter((e) => e.exerciseId === exercise.id)
    .map((e) => {
      if (!validPerformance(exercise.mode, e)) throw Error('invalid-entry:' + e.id)
      const amount =
        e.seconds !== null
          ? decimal(e.seconds) + 's'
          : e.metres !== null
            ? decimal(e.metres) + 'm'
            : String(e.reps) + (e.kg === null ? '' : ' ' + decimal(e.kg))
      return e.sets + 'x' + amount + (e.rpe === null ? '' : ' @ RPE ' + e.rpe)
    })
    .join('\n')
  return { text, warning: 'txt-metadata-loss' as const }
}

function cell(v: unknown) {
  const s = String(v ?? '')
  const guard = typeof v === 'string' && /^(?:[\t\r\n]|\s*[=+\-@＝＋－＠])/.test(s) ? "'" : ''
  return '"' + guard + s.replaceAll('"', '""') + '"'
}
export function exportCsv(entries: readonly Entry[], exercises: readonly Exercise[]) {
  const catalog = new Map(exercises.map((x) => [x.id, x]))
  const fields = [
    'id',
    'exerciseId',
    'date',
    'createdAt',
    'sets',
    'reps',
    'kg',
    'rpe',
    'seconds',
    'metres',
    'bodyKg',
    'sex',
  ] as const
  return [
    [...fields, 'name', 'mode'],
    ...entries.map((e) => {
      const x = catalog.get(e.exerciseId)
      return [...fields.map((k) => e[k]), x?.name, x?.mode]
    }),
  ]
    .map((row) => row.map(cell).join(','))
    .join('\r\n')
}
