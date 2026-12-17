import { it, expect } from 'vitest'
import { normalize, statistics, change, merge } from './integration'
import { confirmTxt, previewTxt, exportTxt, parseBackup, exportJson } from './transfer'
const start = normalize({ entries: [], exercises: [], weights: [], profile: null }, 'cs')
const today = '2026-12-17'
it('connects notes to stats, removes a PR, keeps archive in backup', () => {
  const text = '2x8 90 @ RPE 9\n1x6 95 @ RPE 10\n3x10 75'
  const ex = start.exercises[0]
  const entries = confirmTxt(previewTxt(text, ex), new Set([1, 2, 3]))
  const d = change({ ...start, entries }, { type: 'archive', id: 'dip', archived: true })
  const copy = merge(start, parseBackup(exportJson(d)))
  expect(copy.exercises.find((x) => x.id === 'dip')?.archived).toBe(true)
  expect(exportTxt(ex, copy.entries).text).toBe(text)
  expect(statistics(copy, today).activity).toEqual({})
  expect(statistics(copy, today).entries[entries[0].id]?.e1rm).toBe(117)
  const after = change(copy, { type: 'delete', id: entries[0].id })
  expect(statistics(after, today).exercises.bench?.records?.[0]).toContain('114')
})
it('passes recorded table version into both graphs and log', () => {
  const [e] = confirmTxt(previewTxt('2x8 90 @ RPE 9', start.exercises[0]), new Set([1]), () => ({
    bodyKg: 80,
    sex: 'male',
    date: today,
  }))
  e.standardVersion = 'fixture'
  const s = statistics({ ...start, entries: [e] }, today, {
    versionFor: (x) => x.standardVersion,
    tables: [
      {
        source: 'fixture',
        version: 'fixture',
        exerciseId: 'bench',
        sex: 'male',
        metric: 'e1rmKg',
        rows: [{ bodyKg: 80, thresholds: [56, 75, 98, 124, 151] }],
      },
    ],
  })
  expect(s.best).toBe('Intermediate IV')
  expect(s.entries[e.id]?.league).toContain('1,8 kg')
  expect(s.exercises.bench?.current?.label).toBe(s.best)
})
