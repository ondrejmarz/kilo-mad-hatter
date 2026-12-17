import { useState, useRef, type FormEvent } from 'react'
import {
  core,
  optional,
  type Entry,
  type Exercise,
  type Profile,
  type BodyWeight,
  type Mode,
  type Sex,
} from '../model'
import { translator, parse, numberOf, type Key, type Fields } from './data'
import { Radar, Trend, type Rank, type Point } from './charts'
import './ui.css'

type Status = 'pending' | 'synced' | 'failed' | 'offline'
type Change =
  | { type: 'entry'; value: Omit<Entry, 'id' | 'createdAt'>; id?: string }
  | { type: 'delete'; id: string }
  | { type: 'profile'; value: Profile }
  | { type: 'body'; value: Omit<BodyWeight, 'id'> }
  | { type: 'exercise'; value: Omit<Exercise, 'id'>; id?: string }
  | { type: 'archive'; id: string; archived: boolean }
export interface KiloProps {
  profile: Profile
  entries: readonly Entry[]
  exercises: readonly Exercise[]
  weights: readonly BodyWeight[]
  archived?: readonly string[]
  today: string
  anonymous: boolean
  status: Status
  stats: {
    best?: string
    total?: number
    missing: readonly string[]
    activity: Record<string, number>
    exercises: Record<
      string,
      | {
          best?: Rank
          current?: Rank
          percent?: number
          daily?: Point[]
          records?: string[]
          reason?: string
        }
      | undefined
    >
    entries: Record<
      string,
      { league: string; low?: boolean; status?: Status; e1rm?: number } | undefined
    >
  }
  onChange: (change: Change) => void | Promise<void>
  onOpen: (panel: 'account' | 'transfer') => void
}
const tabs = ['home', 'log', 'add', 'catalog', 'profile'] as const
const modes: Mode[] = ['weight', 'reps', 'weightedBody', 'time', 'distance']
const required = (id: string) => core.some((k) => k === id)
export function KiloApp(p: KiloProps) {
  const { profile, entries, exercises, stats, today, archived = [] } = p
  const { locale } = profile,
    t = translator(locale)
  const num = (n: number) => n.toLocaleString(locale, { maximumFractionDigits: 2 })
  const date = (s: string) => new Date(s + 'T12:00:00').toLocaleDateString(locale)
  const point = (v: Point) => date(v.date) + ' · ' + num(v.value) + ' kg'
  const name = (id: string) =>
    [...core, ...optional].some((k) => k === id)
      ? t(id as Key)
      : (exercises.find((x) => x.id === id)?.name ?? id)
  const [tab, setTab] = useState<(typeof tabs)[number]>('home')
  const [id, select] = useState<string>(core[0]),
    [editing, edit] = useState<Entry>()
  const [filter, setFilter] = useState(''),
    [day, setDay] = useState('')
  const [busy, setBusy] = useState(false),
    [error, setError] = useState('')
  const lock = useRef(false)
  function go(next: typeof tab, e?: Entry) {
    if (lock.current) return
    setError('')
    setTab(next)
    edit(e)
    if (e) select(e.exerciseId)
    else if (next === 'add' && archived.includes(id)) select(core[0])
    window.scrollTo(0, 0)
  }
  async function send(change: Change, done?: () => void) {
    if (lock.current) return
    lock.current = true
    setBusy(true)
    setError('')
    try {
      await p.onChange(change)
      lock.current = false
      done?.()
    } catch {
      setError(t('failed'))
    } finally {
      lock.current = false
      setBusy(false)
    }
  }
  function submit(build: (get: (key: string) => string) => Change | null, done?: () => void) {
    return (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      const data = new FormData(event.currentTarget)
      const change = build((k) => String(data.get(k) ?? '').trim())
      if (change) void send(change, done)
      else setError(t('invalid'))
    }
  }
  const save = (
    <button className="ku-action" disabled={busy}>
      {t('save')}
    </button>
  )
  const options = (active = false) =>
    exercises
      .filter((x) => !active || !archived.includes(x.id) || required(x.id))
      .map((x) => (
        <option key={x.id} value={x.id}>
          {name(x.id)}
        </option>
      ))
  const ordered = [...entries].sort(
    (a, b) => (b.date ?? '').localeCompare(a.date ?? '') || b.createdAt - a.createdAt,
  )
  const visible = ordered.filter((e) => (!filter || filter === e.exerciseId) && (!day || day === e.date))
  const ex = exercises.find((x) => x.id === id),
    mode = ex?.mode
  const last = editing ?? ordered.find((e) => e.exerciseId === id)
  const axes = profile.radar.length >= 3 ? profile.radar : [...core]
  const unit = (m: Mode) =>
    m === 'time'
      ? 's'
      : m === 'distance'
        ? 'm'
        : m === 'reps'
          ? t('reps')
          : m === 'weight'
            ? 'e1RM kg'
            : 'kg'
  function field(k: keyof Fields, label: string) {
    return (
      <label>
        {label}
        <input
          name={k}
          required={k !== 'rpe'}
          inputMode={k === 'sets' || k === 'reps' ? 'numeric' : 'decimal'}
          defaultValue={last?.[k]?.toString().replace('.', locale === 'en' ? '.' : ',')}
        />
      </label>
    )
  }
  function adjust(form: HTMLFormElement, step: number) {
    const input = form.elements.namedItem('kg') as HTMLInputElement
    const n = numberOf(input.value || '0')
    if (Number.isFinite(n))
      input.value = String(step ? Number((n + step).toFixed(10)) : -n).replace(
        '.',
        locale === 'en' ? '.' : ',',
      )
  }
  const days = Array.from({ length: 364 }, (_, i) => {
    const d = new Date(today + 'T12:00:00Z')
    d.setUTCDate(d.getUTCDate() - 363 + i)
    return d.toISOString().slice(0, 10)
  })
  return (
    <div className="ku" lang={locale}>
      <div className="ku-bar">
        <strong>Kilo</strong>
        <small role="status">{t(p.status)}</small>
      </div>
      <h1>{t(editing ? 'edit' : tab)}</h1>
      {tab === 'home' && (
        <>
          <div className="ku-hero">
            {t('history')}
            <strong>{stats.best ?? '—'}</strong>
            {!stats.best &&
              (profile.sex && p.weights.length
                ? t('unknown')
                : t('missing') + ' · ' + t('sex') + ' / ' + t('body'))}
          </div>
          <div className="ku-card">
            <small>
              <a
                style={{ color: 'inherit' }}
                href="https://strengthlevel.com/strength-standards"
                target="_blank"
                rel="noreferrer"
              >
                Strength Level ↗
              </a>
            </small>{' '}
            <Radar locale={locale} axes={axes.map((k) => ({ name: name(k), ...stats.exercises[k] }))} />
            <details>
              <summary>{t('axes')}</summary>
              {exercises.map((x) => {
                const checked = axes.includes(x.id)
                return (
                  <label className="ku-row" key={x.id}>
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={busy || (checked && axes.length <= 3)}
                      onChange={() =>
                        send({
                          type: 'profile',
                          value: {
                            ...profile,
                            radar: checked ? axes.filter((k) => k !== x.id) : [...axes, x.id],
                          },
                        })
                      }
                    />
                    {name(x.id)}
                  </label>
                )
              })}
            </details>
          </div>
          <div className="ku-card">
            {t('total')}
            <strong>
              {stats.total != null
                ? num(stats.total) + ' kg'
                : t('missing') + ' · ' + stats.missing.map(name).join(', ')}
            </strong>
          </div>
          {exercises
            .filter((x) => x.goal)
            .map((x) => {
              const percent = stats.exercises[x.id]?.percent
              return (
                <div className="ku-card" key={x.id}>
                  {t('goal')} · {name(x.id)} · {num(x.goal!)} {unit(x.mode)}
                  <strong>{percent == null ? '—' : num(percent) + '%'}</strong>
                </div>
              )
            })}
          <h2>{t('activity')}</h2>
          <div
            className="ku-grid"
            ref={(el) => {
              if (el && !el.dataset.ready) {
                el.scrollLeft = el.scrollWidth
                el.dataset.ready = '1'
              }
            }}
          >
            {days.map((d) => {
              const n = stats.activity[d] ?? 0
              return (
                <button
                  key={d}
                  title={date(d)}
                  aria-label={date(d) + ' · ' + t('sets') + ' ' + num(n)}
                  style={{
                    background:
                      'color-mix(in srgb,var(--lime) ' + Math.min(100, n * 7) + '%,var(--panel))',
                    color: n > 6 ? '#111' : 'inherit',
                  }}
                  onClick={() => {
                    setFilter('')
                    setDay(d)
                    go('log')
                  }}
                >
                  {n || '·'}
                </button>
              )
            })}
          </div>
        </>
      )}
      {tab === 'add' && (
        <>
          <label>
            {t('catalog')}
            <select value={id} disabled={!!editing} onChange={(e) => select(e.target.value)}>
              {options(!editing)}
            </select>
          </label>
          {mode && (
            <form
              key={editing?.id ?? id}
              onSubmit={submit(
                (get) => {
                  const f = parse(mode, get)
                  const date = get('date') || null
                  if (!f || (!date && !editing)) return null
                  const bodyKg =
                    editing?.bodyKg ??
                    [...p.weights]
                      .filter((w) => date && w.date <= date)
                      .sort((a, b) => b.date.localeCompare(a.date))[0]?.kg ??
                    null
                  return {
                    type: 'entry',
                    id: editing?.id,
                    value: { ...f, date, exerciseId: id, bodyKg, sex: editing?.sex ?? profile.sex },
                  }
                },
                () => {
                  setFilter('')
                  setDay('')
                  go('log')
                },
              )}
            >
              <label>
                {t('date')}
                <input
                  type="date"
                  name="date"
                  required={!editing}
                  defaultValue={editing ? (editing.date ?? '') : today}
                />
              </label>
              <div className="ku-row">
                {field('sets', t('sets'))}
                {mode === 'time'
                  ? field('seconds', t('time'))
                  : mode === 'distance'
                    ? field('metres', t('distance'))
                    : field('reps', t('reps'))}
              </div>
              {(mode === 'weight' || mode === 'weightedBody') && (
                <>
                  {field('kg', mode === 'weight' ? 'kg' : t('weightedBody') + ' (kg)')}
                  <div className="ku-row">
                    {(mode === 'weight' ? [-2.5, 2.5] : [-2.5, 0, 2.5]).map((s) => (
                      <button
                        key={s}
                        type="button"
                        aria-label={s ? undefined : t('sign')}
                        onClick={(e) => adjust(e.currentTarget.form!, s)}
                      >
                        {s ? (s > 0 ? '+' : '') + num(s) : '±'}
                      </button>
                    ))}
                  </div>
                </>
              )}
              {field('rpe', 'RPE · 1–10 (±' + num(0.5) + ')')}
              {save}
              <button type="button" onClick={() => go('log')}>
                {t('cancel')}
              </button>
            </form>
          )}
        </>
      )}
      {tab === 'log' && (
        <>
          <label>
            {t('catalog')}
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="">{t('all')}</option>
              {options()}
            </select>
          </label>
          <label>
            {t('date')}
            <input type="date" value={day} onChange={(e) => setDay(e.target.value)} />
          </label>
          <button
            onClick={() => {
              setFilter('')
              setDay('')
            }}
          >
            {t('all')}
          </button>
          {!visible.length && <p>{t('empty')}</p>}
          {visible.map((e) => {
            const s = stats.entries[e.id]
            return (
              <div key={e.id} className="ku-card">
                {e.date ? date(e.date) : '—'} · {name(e.exerciseId)} {s?.status && t(s.status)}
                <strong>
                  {num(e.sets)} ×{' '}
                  {e.seconds ? num(e.seconds) + ' s' : e.metres ? num(e.metres) + ' m' : num(e.reps!)}{' '}
                  {e.kg != null && num(e.kg) + ' kg'} {e.rpe && '@ RPE ' + num(e.rpe)}
                </strong>
                {s?.e1rm && <div>e1RM · {num(s.e1rm)} kg</div>}
                {s?.low && <div>{t('low')}</div>}
                {s?.league ?? t('unknown')}
                <div className="ku-row">
                  <button onClick={() => go('add', e)}>{t('edit')}</button>
                  <button
                    disabled={busy}
                    onClick={() => {
                      if (window.confirm(t('confirm'))) void send({ type: 'delete', id: e.id })
                    }}
                  >
                    {t('remove')}
                  </button>
                </div>
              </div>
            )
          })}
        </>
      )}
      {tab === 'catalog' && (
        <>
          {exercises.map((x) => {
            const s = stats.exercises[x.id],
              hidden = archived.includes(x.id)
            return (
              <details className="ku-card" key={x.id}>
                <summary>
                  {name(x.id)} {hidden ? '◌' : ''}
                </summary>
                {x.parentId && t('variant') + ' · ' + name(x.parentId)}
                {s?.reason}
                {s?.records?.map((r, i) => (
                  <div key={i}>{r}</div>
                ))}
                {!!s?.daily?.length && (
                  <>
                    <h2>{t('daily')}</h2>
                    <Trend points={s.daily} format={point} />
                  </>
                )}
                <form
                  key={x.goal}
                  onSubmit={submit((get) => {
                    const goal = get('goal') ? numberOf(get('goal')) : undefined
                    const { id, goal: old, ...rest } = x
                    return goal !== undefined && !(goal > 0)
                      ? null
                      : { type: 'exercise', id, value: goal ? { ...rest, goal } : rest }
                  })}
                >
                  <label>
                    {t('goal')} · {unit(x.mode)}
                    <input
                      name="goal"
                      inputMode="decimal"
                      defaultValue={x.goal?.toLocaleString(locale, {
                        useGrouping: false,
                        maximumFractionDigits: 20,
                      })}
                    />
                  </label>
                  {save}
                </form>
                {!required(x.id) && (
                  <button
                    disabled={busy}
                    onClick={() => send({ type: 'archive', id: x.id, archived: !hidden })}
                  >
                    {t(hidden ? 'restore' : 'archive')}
                  </button>
                )}
              </details>
            )
          })}
          <form
            onSubmit={(e) => {
              const form = e.currentTarget
              submit(
                (get) =>
                  get('name')
                    ? {
                        type: 'exercise',
                        value: {
                          name: get('name'),
                          mode: get('mode') as Mode,
                          ...(get('parent') ? { parentId: get('parent') } : {}),
                        },
                      }
                    : null,
                () => form.reset(),
              )(e)
            }}
          >
            <label>
              {t('name')}
              <input maxLength={250} required name="name" />
            </label>
            <label>
              {t('mode')}
              <select name="mode">
                {modes.map((m) => (
                  <option key={m} value={m}>
                    {t(m)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {t('variant')}
              <select name="parent">
                <option value="">—</option>
                {options()}
              </select>
            </label>
            {save}
          </form>
        </>
      )}
      {tab === 'profile' && (
        <>
          {p.anonymous && <p>{t('risk')}</p>}
          <div className="ku-row">
            <button onClick={() => p.onOpen('account')}>{t('account')}</button>
            <button onClick={() => p.onOpen('transfer')}>{t('transfer')}</button>
          </div>
          <form
            onSubmit={submit((get) => {
              const birthYear = get('year') ? numberOf(get('year')) : null
              if (
                birthYear !== null &&
                (!Number.isInteger(birthYear) ||
                  birthYear < 1900 ||
                  birthYear > Number(today.slice(0, 4)))
              )
                return null
              return {
                type: 'profile',
                value: {
                  ...profile,
                  birthYear,
                  sex: (get('sex') as Sex) || null,
                  locale: get('locale') as Profile['locale'],
                },
              }
            })}
          >
            <label>
              {t('language')}
              <select name="locale" defaultValue={locale}>
                <option value="cs">Čeština</option>
                <option value="en">English</option>
                <option value="de">Deutsch</option>
              </select>
            </label>
            <label>
              {t('sex')}
              <select name="sex" defaultValue={profile.sex ?? ''}>
                <option value="">—</option>
                <option value="male">{t('male')}</option>
                <option value="female">{t('female')}</option>
              </select>
            </label>
            <label>
              {t('year')}
              <input inputMode="numeric" name="year" defaultValue={profile.birthYear ?? ''} />
            </label>
            {save}
          </form>
          <form
            onSubmit={submit((get) => {
              const kg = numberOf(get('kg'))
              return kg > 0 ? { type: 'body', value: { kg, date: get('date') } } : null
            })}
          >
            <label>
              {t('body')}
              <input name="kg" required inputMode="decimal" />
            </label>
            <label>
              {t('date')}
              <input name="date" type="date" required defaultValue={today} />
            </label>
            {save}
          </form>
          <Trend
            points={p.weights
              .map((w) => ({ date: w.date, value: w.kg }))
              .sort((a, b) => a.date.localeCompare(b.date))}
            format={point}
          />
        </>
      )}
      {error && <div role="alert">{error}</div>}
      <nav>
        {tabs.map((k) => (
          <button
            key={k}
            aria-label={t(k)}
            aria-current={tab === k ? 'page' : undefined}
            onClick={() => go(k)}
          >
            {k === 'add' ? '+' : t(k)}
          </button>
        ))}
      </nav>
    </div>
  )
}
