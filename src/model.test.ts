import { expect, it } from 'vitest'
import { core, optional } from './model'
it('keeps the three total lifts separate from optional exercises', () => {
  expect(core).toEqual(['bench', 'squat', 'deadlift'])
  expect(new Set([...core, ...optional]).size).toBe(12)
})
