import { it, expect } from 'vitest'
import { tables } from './standards'
import { rank } from './index'
import { core, optional } from '../model'
it('validates every standard and bodyweight row', () => {
  for (const id of [...core, ...optional])
    for (const sex of ['male', 'female']) {
      const t = tables.filter((x) => x.exerciseId === id && x.sex === sex)
      expect(t).toHaveLength(1)
      for (const [i, row] of t[0].rows.entries()) {
        expect(row.bodyKg).toBe((sex === 'male' ? 50 : 40) + 5 * i)
        expect(rank(row.thresholds[4], row.thresholds).league).toBe('Elite')
        expect(rank(1, row.thresholds).radar).toBeGreaterThanOrEqual(0)
      }
    }
  expect(tables.flatMap((t) => t.rows)).toHaveLength(432)
  expect(rank(117, tables[0].rows[6].thresholds)).toMatchObject({ league: 'Intermediate', grade: 'IV' })
})
