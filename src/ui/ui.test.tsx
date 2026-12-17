import { describe, it, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { labels, language, parse, translator } from './data'
import { KiloApp } from './index'
import { core, optional, type Mode } from '../model'

const read = (mode: Mode, values: Record<string, string>) => parse(mode, (k) => values[k] ?? '')
const sample = { sets: '2', reps: '8', kg: '90', rpe: '9' }
describe('input', () => {
  it('accepts localized numbers and optional RPE', () => {
    expect(read('weight', { ...sample, kg: '90,5', rpe: '9.5' })).toMatchObject({ kg: 90.5, rpe: 9.5 })
    expect(read('weightedBody', { ...sample, kg: '-10', rpe: '' })).toMatchObject({ kg: -10, rpe: null })
    expect(read('reps', sample)?.kg).toBeNull()
    expect(read('time', { sets: '2', seconds: '60' })?.seconds).toBe(60)
    expect(read('distance', { sets: '3', metres: '40' })?.metres).toBe(40)
  })
  it.each([
    { sets: '0' },
    { reps: '1.2' },
    { kg: '-10' },
    { kg: '0' },
    { kg: '9e2' },
    { rpe: '0.5' },
    { rpe: '10.5' },
    { rpe: '9.2' },
  ])('rejects %o', (bad) => {
    expect(read('weight', Object.assign({}, sample, bad) as Record<string, string>)).toBeNull()
  })
})
it('covers every locale and built-in exercise', () => {
  for (const key of [...core, ...optional]) expect(labels[key]).toBeDefined()
  for (const row of Object.values(labels)) {
    expect(row).toHaveLength(3)
    row.forEach((s) => expect(s.trim()).toBeTruthy())
  }
  expect(language('fr')).toBe('en')
  expect(language('de-AT')).toBe('de')
})
for (const locale of ['cs', 'en', 'de'] as const)
  it('renders ' + locale, () => {
    const html = renderToStaticMarkup(
      <KiloApp
        profile={{ locale, sex: null, birthYear: null, radar: [] }}
        today="2026-03-01"
        anonymous
        status="offline"
        exercises={[]}
        entries={[]}
        weights={[]}
        stats={{ missing: [...core], activity: {}, entries: {}, exercises: {} }}
        onChange={() => {}}
        onOpen={() => {}}
      />,
    )
    for (const key of ['home', 'log', 'catalog', 'profile', 'add', 'deadlift'] as const)
      expect(html).toContain(translator(locale)(key))
  })
