import { expect, it } from 'vitest'
import { core, type Entry, type Exercise } from '../model'
import { estimate, rank, summarize, overview, evaluateEntry, inFormWindow, type Catalog } from './index'

const today = '2026-04-01'
const bench: Exercise = { id: 'bench', name: 'Bench', mode: 'weight', goal: 130 }
const e: Entry = {
  id: 'a',
  exerciseId: 'bench',
  date: today,
  createdAt: 0,
  sets: 2,
  reps: 8,
  kg: 90,
  rpe: 9,
  seconds: null,
  metres: null,
  sex: 'male',
  bodyKg: 75,
}
const t = [56, 75, 98, 124, 151] as const
const catalog: Catalog = {
  versionFor: () => '1',
  tables: [
    {
      exerciseId: 'bench',
      source: 'fixture',
      version: '1',
      sex: 'male',
      metric: 'e1rmKg',
      rows: [
        { bodyKg: 70, thresholds: [51, 70, 93, 119, 146] },
        { bodyKg: 80, thresholds: [61, 80, 103, 129, 156] },
      ],
    },
  ],
}

it('uses effective reps and actual volume', () => {
  expect(estimate(90, 8, 9)).toEqual({ n: 9, e1rm: 117, lowAccuracy: false })
  expect(estimate(90, 1).e1rm).toBe(90)
  expect(estimate(90, 10).lowAccuracy).toBe(false)
  expect(estimate(90, 10, 9.5).lowAccuracy).toBe(true)
  expect(summarize(bench, [e], today)).toMatchObject({ best: 117, dailyVolume: 1440, goalPercent: 90 })
})
it('includes minima and caps Elite', () => {
  expect(rank(117, t)).toMatchObject({ league: 'Intermediate', grade: 'IV' })
  expect(rank(117, t).remaining).toBeCloseTo(1.8)
  expect(rank(55, t)).toMatchObject({ league: null, remaining: 1 })
  expect(rank(151, t)).toMatchObject({ league: 'Elite', next: null, radar: 1 })
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 5; j++)
      expect(rank(t[i] + ((t[i + 1] - t[i]) * j) / 5, t).grade).toBe(['I', 'II', 'III', 'IV', 'V'][j])
})
it('uses snapshot, metric and recorded version only', () => {
  const score = (patch: Partial<Entry>) => evaluateEntry('weight', { ...e, ...patch }, catalog)
  expect(score({})).toMatchObject({ grade: 'IV', next: 118.8 })
  expect(score({ sex: null })).toBe('missingSex')
  expect(score({ bodyKg: null })).toBe('missingBodyWeight')
  for (const bodyKg of [69, 81]) expect(score({ bodyKg })).toBe('outsideRange')
  for (const bodyKg of [70, 80]) expect(typeof score({ bodyKg })).toBe('object')
  expect(evaluateEntry('weight', e, { ...catalog, versionFor: () => '2' })).toBe('missingStandard')
  expect(evaluateEntry('weightedBody', e, catalog)).toBe('missingStandard')
})
it('excludes unknown dates from days and form, keeps PR until removed', () => {
  const pr = { ...e, id: 'b', date: null, reps: 1, kg: 160, rpe: null }
  const s = summarize(bench, [e, pr, { ...e, id: 'c', kg: 80 }], today, catalog)
  expect(s.history?.league).toBe('Elite')
  expect(s.form?.grade).toBe('IV')
  expect(s.days.get(today)).toEqual({ sets: 4, volume: 2720, e1rm: 117 })
  expect(s.byReps.get(8)).toBe(90)
  expect(s.heaviest).toBe(160)
  expect(summarize(bench, [e], today, catalog).history?.grade).toBe('IV')
})
it('counts local calendar dates across DST', () => {
  expect(
    ['2026-01-01', '2026-01-02', today, '2026-04-02', null].map((d) => inFormWindow(d, today)),
  ).toEqual([false, true, true, false, false])
})
it('keeps variant separate and reports incomplete total', () => {
  const exercises = [
    ...core.map((id) => ({ ...bench, id })),
    { ...bench, id: 'pause', parentId: 'bench' },
  ]
  const entries = exercises.map(({ id }) => ({
    ...e,
    id,
    exerciseId: id,
    kg: id === 'pause' ? 200 : 90,
  }))
  expect(overview(exercises, entries, today).estimatedTotal).toBe(351)
  const partial = overview(exercises, entries.slice(1), today)
  expect(partial).toMatchObject({ estimatedTotal: null, missing: ['bench'] })
  expect(partial.activity.get(today)).toBe(6)
})
it('separates assisted load, clean reps, time and distance', () => {
  const data = [
    { ...e, kg: -10, reps: 20, exerciseId: 'assisted' },
    { ...e, kg: null, seconds: 60, metres: 40 },
  ]
  expect(summarize({ ...bench, mode: 'reps' }, data, today).best).toBe(8)
  expect(summarize({ ...bench, id: 'assisted', mode: 'weightedBody' }, data, today).best).toBe(-10)
  expect(summarize({ ...bench, mode: 'time' }, data, today).best).toBe(60)
  expect(summarize({ ...bench, mode: 'distance' }, data, today).best).toBe(40)
})
