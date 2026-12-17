import { core, optional, type Profile, type Exercise, type Locale, type Entry } from './model'
import { overview, estimate, type Rating, type Catalog } from './strength'
import type { Data } from './transfer'
import type { KiloProps } from './ui'
import { translator } from './ui/data'

import { tables } from './strength/standards'
export const standardVersion = 'sl-2026-12-17'
// Pre-release records without a version always use the first snapshot.
export const catalog: Catalog = { tables, versionFor: (e) => e.standardVersion ?? 'sl-2026-12-17' }
export const builtins: Exercise[] = [...core, ...optional].map((id) => ({
  id,
  name: translator('en')(id),
  mode: ['pushup', 'pullup', 'dip'].includes(id) ? 'reps' : 'weight',
}))
export type Store = Data & { profile: Profile }
export function normalize(data: Data, locale: Locale): Store {
  const rows = new Map(data.exercises.map((x) => [x.id, x]))
  for (const x of builtins) {
    const item = rows.get(x.id)
    if (item && (item.mode !== x.mode || item.parentId)) throw Error('catalog mismatch')
  }
  const exercises = Array.from(new Map([...builtins, ...data.exercises].map((x) => [x.id, x])).values())
  const profile = data.profile ?? { locale, sex: null, birthYear: null, radar: [...core] }
  return {
    profile: profile.radar.length ? profile : { ...profile, radar: [...core] },
    exercises,
    weights: data.weights,
    entries: [...data.entries].sort((a, b) => a.createdAt - b.createdAt),
  }
}
export function merge(a: Store, b: Data) {
  const union = <T extends { id: string }>(x: T[], y: T[]) =>
    Array.from(new Map([...x, ...y].map((v) => [v.id, v])).values())
  return normalize(
    {
      profile: b.profile ?? a.profile,
      entries: union(a.entries, b.entries),
      exercises: union(a.exercises, b.exercises),
      weights: union(
        a.weights.filter((w) => !b.weights.some((v) => w.date === v.date)),
        b.weights,
      ),
    },
    a.profile.locale,
  )
}
export function change(d: Store, c: Parameters<KiloProps['onChange']>[0]): Store {
  const id = () => crypto.randomUUID()
  const add = <T extends { id: string }>(items: T[], value: T) => [
    ...items.filter((e) => e.id !== value.id),
    value,
  ]
  switch (c.type) {
    case 'profile':
      return { ...d, profile: c.value }
    case 'body':
      return {
        ...d,
        weights: add(d.weights, {
          ...c.value,
          id: d.weights.find((w) => w.date === c.value.date)?.id ?? c.value.date,
        }),
      }
    case 'archive':
      return {
        ...d,
        exercises: d.exercises.map((x) => (x.id === c.id ? { ...x, archived: c.archived } : x)),
      }
    case 'exercise':
      return { ...d, exercises: add(d.exercises, { ...c.value, id: c.id ?? id() }) }
    case 'delete':
      return { ...d, entries: d.entries.filter((x) => x.id !== c.id) }
    case 'entry': {
      const old = d.entries.find((x) => x.id === c.id)
      const version = standardVersion
      const entry: Entry = {
        ...(!old && version ? { standardVersion: version } : {}),
        ...old,
        ...c.value,
        id: c.id ?? id(),
        createdAt: old?.createdAt ?? Date.now(),
      }
      return { ...d, entries: add(d.entries, entry) }
    }
  }
}
export function statistics(d: Store, today: string, standards = catalog): KiloProps['stats'] {
  const loc = d.profile.locale,
    t = translator(loc)
  const fmt = (n: number) => n.toLocaleString(loc, { maximumFractionDigits: 2 })
  const label = (r: Rating) => [r.league, r.grade].filter(Boolean).join(' ') || '< Beginner'
  const point = (r: Rating | null) => (r ? { radius: r.radar, label: label(r) } : undefined)
  const o = overview(d.exercises, d.entries, today, standards)
  const stats: KiloProps['stats'] = {
    total: o.estimatedTotal ?? undefined,
    missing: o.missing,
    best: o.history ? label(o.history) : undefined,
    activity: Object.fromEntries(o.activity),
    entries: Object.create(null),
    exercises: Object.create(null),
  }
  const lookup = new Map(d.entries.map((e) => [e.id, e]))
  for (const x of d.exercises) {
    const s = o.summaries.get(x.id)!
    const unit =
      x.mode === 'weight'
        ? 'e1RM · kg'
        : x.mode === 'reps'
          ? t('reps')
          : x.mode === 'time'
            ? 's'
            : x.mode === 'distance'
              ? 'm'
              : 'kg'
    const records = s.best === null ? [] : [t('history') + ' · ' + fmt(s.best) + ' ' + unit]
    if (s.heaviest !== null) records.push('Max · ' + fmt(s.heaviest) + ' kg')
    if (s.dailyVolume !== null)
      records.push('Σ · ' + fmt(s.dailyVolume) + ' kg / ' + { cs: 'den', de: 'Tag', en: 'day' }[loc])
    for (const [n, v] of [...s.byReps].sort(([a], [b]) => a - b))
      records.push(n + 'RM · ' + fmt(v) + ' kg')
    stats.exercises[x.id] = {
      records,
      best: point(s.history),
      current: point(s.form),
      percent: s.goalPercent ?? undefined,
      daily: [...s.days].flatMap(([date, v]) => (v.e1rm === null ? [] : [{ date, value: v.e1rm }])),
    }
    for (const [id, r] of s.ratings) {
      const e = lookup.get(id)!,
        est = x.mode === 'weight' ? estimate(e.kg!, e.reps!, e.rpe) : null
      const league =
        typeof r === 'string'
          ? r === 'missingSex'
            ? t('missing') + ' · ' + t('sex')
            : r === 'missingBodyWeight'
              ? t('missing') + ' · ' + t('body')
              : t('unknown')
          : label(r) +
            (r.remaining
              ? ' · +' + fmt(r.remaining) + ' ' + (r.metric === 'reps' ? t('reps') : 'kg')
              : '')
      stats.entries[id] = { league, e1rm: est?.e1rm, low: est?.lowAccuracy }
    }
  }
  return stats
}
