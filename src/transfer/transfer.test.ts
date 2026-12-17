import { it, expect } from 'vitest'
import {
  previewTxt,
  previewFile,
  confirmTxt,
  exportTxt,
  exportCsv,
  exportJson,
  parseBackup,
  previewRestore,
  type Data,
} from './index'
import type { Exercise } from '../model'

const bench: Exercise = { id: 'bench', name: 'Benč', mode: 'weight' }
const sample = `2x8 90 @ RPE 9
1x6 95 @ RPE 10
3x10 75`
let i = 0
const next = () => String(++i)
const entries = confirmTxt(previewTxt(sample, bench), new Set([3, 1, 2]), undefined, next, 123)
it('preserves order and flags repeated imports', () => {
  expect(exportTxt(bench, entries).text).toBe(sample)
  expect(entries[0]).toMatchObject({ date: null, bodyKg: null, sets: 2, reps: 8, kg: 90, rpe: 9 })
  const p = previewTxt(sample, bench, entries)
  expect(p.rows.every((r) => 'duplicate' in r && r.duplicate)).toBe(true)
  expect(confirmTxt(p, new Set([2]), () => ({ bodyKg: 76, date: '2024-02-29' }), next)).toMatchObject([
    { kg: 95, bodyKg: 76, date: '2024-02-29' },
  ])
})
it('reads UTF-8 CRLF and reports original lines', async () => {
  const p = await previewFile(
    new Blob(['\uFEFF2 × 8 90,5 @ RPE 9,5\r\n\r\n2x8 90.5 @9.5\nwrong']),
    bench,
  )
  expect(p.rows).toMatchObject([
    { value: { kg: 90.5, rpe: 9.5 } },
    { duplicate: true },
    { line: 4, error: 'format' },
  ])
})
it.each([
  '0x1 5',
  '2x0 5',
  '1x1 -2',
  '1x1 0',
  '1x1',
  '1x1 2 @9.2',
  '1x1 2 @11',
  '2x2s',
  '2x2 5kg',
  '2x2.5 3',
])('rejects %s', (s) => {
  expect(previewTxt(s, bench).rows[0]).toHaveProperty('error')
})
it.each([
  ['reps', '3x10'],
  ['weightedBody', '3x8 -10'],
  ['weightedBody', '2x4 5.5'],
  ['time', '2x60s'],
  ['distance', '3x40m'],
] as const)('round trips %s', (mode, s) => {
  const x = { ...bench, id: 'custom', mode }
  const e = confirmTxt(previewTxt(s, x), new Set([1]), undefined, next)
  expect(exportTxt(x, e).text).toBe(s)
  expect(
    parseBackup(exportJson({ profile: null, entries: e, weights: [], exercises: [x] })).entries,
  ).toEqual(e)
})
const data: Data = {
  profile: { sex: null, birthYear: null, locale: 'cs', radar: ['bench', 'squat', 'deadlift'] },
  entries,
  exercises: [bench],
  weights: [{ id: 'w', date: '2024-02-29', kg: 80 }],
}
it('validates restore and reports conflicts', () => {
  const json = exportJson(data)
  expect(parseBackup(json)).toEqual({ version: 1, ...data })
  const { conflicts } = previewRestore(json, { ...data, entries: [{ ...entries[0], kg: 100 }] })
  expect(conflicts).toContainEqual({ collection: 'entries', id: entries[0].id, reason: 'different' })
  for (const patch of [
    { version: 2 },
    { token: 'secret' },
    { entries: [...entries, ...entries] },
    { weights: [{ ...data.weights[0], date: '2023-02-29' }] },
    { entries: [{ ...entries[0], exerciseId: 'missing' }] },
    { exercises: [{ ...bench, id: 'x', parentId: 'x' }] },
    { profile: { ...data.profile, password: 'secret' } },
  ])
    expect(() => parseBackup(JSON.stringify({ ...data, version: 1, ...patch }))).toThrow()
})
it('escapes CSV formulas and quotes', () => {
  expect(exportCsv(entries, [{ ...bench, name: ' =A1,"x"' }])).toContain(`"' =A1,""x"""`)
})
