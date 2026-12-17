import { useState } from 'react'
import { previewTxt, confirmTxt, exportTxt, exportCsv, exportJson, previewRestore } from './transfer'
import { merge, builtins, standardVersion, type Store } from './integration'
import { translator, type Key } from './ui/data'
import type { Locale } from './model'
import type { createCloud, State } from './cloud'

export const words = (locale: Locale) => (cs: string, en: string, de: string) => ({ cs, en, de })[locale]
function download(name: string, text: string) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }))
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 30000)
}
export function Transfer({
  data,
  save,
  close,
}: {
  data: Store
  save: (v: Store) => void
  close: () => void
}) {
  const { profile, entries, exercises } = data
  const t = translator(profile.locale),
    w = words(profile.locale)
  const [id, choose] = useState('bench'),
    [raw, input] = useState(''),
    [error, fail] = useState(false)
  const [skip, setSkip] = useState<number[]>([])
  const x = exercises.find((e) => e.id === id) ?? exercises[0]
  const json = raw.trimStart().startsWith('{')
  const preview = previewTxt(json ? '' : raw, x, entries)
  const selected = new Set(
    preview.rows.flatMap((r) => ('value' in r && !skip.includes(r.line) ? [r.line] : [])),
  )
  let restore: ReturnType<typeof previewRestore> | undefined
  if (json)
    try {
      restore = previewRestore(raw, data)
    } catch {}
  const conflicts = restore?.conflicts.filter((c) => c.reason !== 'same') ?? []
  function update(s: string) {
    input(s)
    fail(false)
    setSkip([])
  }
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        try {
          if (restore) {
            if (
              !confirm(
                w(
                  'Sloučit a přepsat uvedené konflikty?',
                  'Merge and overwrite listed conflicts?',
                  'Zusammenführen und Konflikte überschreiben?',
                ),
              )
            )
              return
            save(merge(data, restore.backup))
          } else {
            const fields = new FormData(event.currentTarget)
            const date = String(fields.get('date') || '') || null
            const body = String(fields.get('body') || '').trim()
            const bodyKg = body
              ? Number(body.replace(',', '.'))
              : ([...data.weights]
                  .filter((v) => date && v.date <= date)
                  .sort((a, b) => b.date.localeCompare(a.date))[0]?.kg ?? null)
            const added = confirmTxt(preview, selected, () => ({ date, bodyKg, sex: profile.sex }))
            const now = Date.now()
            added.forEach((v, i) => {
              v.createdAt = now - added.length + i
              v.standardVersion = standardVersion
            })
            save({ ...data, entries: [...entries, ...added] })
          }
          close()
        } catch {
          fail(true)
        }
      }}
    >
      <label>
        {t('catalog')}
        <select
          value={id}
          onChange={(e) => {
            choose(e.target.value)
            setSkip([])
          }}
        >
          {exercises.map((v) => (
            <option key={v.id} value={v.id}>
              {builtins.some((b) => b.id === v.id) ? t(v.id as Key) : v.name}
            </option>
          ))}
        </select>
      </label>
      <div className="ku-row">
        <button
          type="button"
          onClick={() => {
            if (
              confirm(
                w(
                  'TXT vynechá datum a profil. Pokračovat?',
                  'TXT omits dates and profile. Continue?',
                  'TXT ohne Datum und Profil. Weiter?',
                ),
              )
            )
              download(x.id + '.txt', exportTxt(x, entries).text)
          }}
        >
          ↓ TXT
        </button>
        <button type="button" onClick={() => download('kilo.csv', exportCsv(entries, exercises))}>
          ↓ CSV
        </button>
        <button type="button" onClick={() => download('kilo.json', exportJson(data))}>
          ↓ JSON
        </button>
      </div>
      <label>
        ↑ TXT / JSON
        <input
          type="file"
          accept=".txt,.json"
          onChange={async (e) => {
            const file = e.target.files?.[0]
            if (file)
              try {
                update(new TextDecoder('utf-8', { fatal: true }).decode(await file.arrayBuffer()))
              } catch {
                update('')
                fail(true)
              }
          }}
        />
      </label>
      <textarea
        aria-label="TXT / JSON"
        rows={5}
        value={raw}
        onChange={(e) => update(e.target.value)}
        placeholder="2x8 90 @ RPE 9"
      />
      {!json && (
        <>
          <label>
            {t('date')}
            <input type="date" name="date" />
          </label>
          <label>
            {t('body')}
            <input inputMode="decimal" name="body" />
          </label>
          {preview.rows.map((r) => (
            <label key={r.line} className="ku-row">
              <input
                type="checkbox"
                disabled={'error' in r}
                checked={selected.has(r.line)}
                onChange={(e) =>
                  setSkip(e.target.checked ? skip.filter((n) => n !== r.line) : [...skip, r.line])
                }
              />
              <span>
                {r.line} · {r.raw}{' '}
                {'error' in r
                  ? t('invalid')
                  : r.duplicate
                    ? w('Možná duplicita', 'Possible duplicate', 'Mögliches Duplikat')
                    : ''}
              </span>
            </label>
          ))}
        </>
      )}
      {restore && (
        <>
          <b>
            {t('log')} · {restore.backup.entries.length}
          </b>
          {conflicts.map((c) => {
            const value = (d: Store | NonNullable<typeof restore>['backup']) =>
              c.collection === 'profile' ? d.profile : d[c.collection].find((v) => v.id === c.id)
            const incoming = value(restore!.backup)
            const old =
              c.reason === 'date'
                ? data.weights.find((v) => incoming && 'date' in incoming && v.date === incoming.date)
                : value(data)
            return (
              <details key={c.collection + c.id + c.reason}>
                <summary>
                  ⚠ {c.collection} · {c.id}
                </summary>
                {JSON.stringify(old)} → {JSON.stringify(incoming)}
              </details>
            )
          })}
        </>
      )}
      {(error || (json && !restore)) && <p>{t('invalid')}</p>}
      <button className="ku-action" disabled={json ? !restore : !selected.size}>
        {json ? t('restore') : t('save') + ' · ' + selected.size}
      </button>
    </form>
  )
}
export function Account({
  cloud,
  user,
  locale,
  close,
}: {
  cloud: ReturnType<typeof createCloud> | null
  user: State['user']
  locale: Locale
  close: () => void
}) {
  const w = words(locale),
    t = translator(locale)
  const [message, set] = useState(''),
    [busy, wait] = useState(false)
  if (!cloud)
    return (
      <p>
        {w(
          'Data jsou pouze v tomto prohlížeči. Zálohu stáhnete v části Import a export.',
          'Browser storage only. Download a backup under Import and export.',
          'Nur im Browser gespeichert. Sicherung unter Import und Export.',
        )}
      </p>
    )
  async function act(fn: () => Promise<unknown>, reset = false) {
    if (!navigator.onLine) {
      set(t('offline'))
      return
    }
    wait(true)
    try {
      await fn()
      if (reset) set('✓')
      else close()
    } catch {
      set(t('failed'))
    } finally {
      wait(false)
    }
  }
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      {user?.email}
      {(!user || user.anonymous) && (
        <>
          <input name="email" aria-label="Email" placeholder="Email" type="email" autoComplete="email" />
          <input
            name="password"
            aria-label="Password"
            placeholder={w('Heslo', 'Password', 'Passwort')}
            type="password"
            autoComplete="current-password"
          />
          {(['link', 'login', 'reset'] as const).map((k, i) =>
            k === 'link' && !user ? null : (
              <button
                type="button"
                key={k}
                disabled={busy}
                onClick={(e) => {
                  const f = new FormData(e.currentTarget.form!),
                    email = String(f.get('email')).trim(),
                    pw = String(f.get('password'))
                  if (
                    k === 'login' &&
                    user &&
                    !confirm(
                      w(
                        'Přihlášením ztratíte přístup k anonymním datům. Pro jejich zachování použijte Propojit účet. Pokračovat?',
                        'Signing in loses anonymous data access. Link the account to keep it. Continue?',
                        'Beim Anmelden verlieren Sie den Zugriff auf anonyme Daten. Konto verknüpfen, um sie zu behalten. Weiter?',
                      ),
                    )
                  )
                    return
                  void act(
                    () =>
                      k === 'reset'
                        ? cloud!.resetPassword(email)
                        : k === 'link'
                          ? cloud!.link(user!.uid, email, pw)
                          : cloud!.login(email, pw),
                    k === 'reset',
                  )
                }}
              >
                {
                  [
                    w('Propojit účet', 'Link account', 'Konto verknüpfen'),
                    w('Přihlásit se', 'Sign in', 'Anmelden'),
                    w('Obnovit heslo', 'Reset password', 'Passwort zurücksetzen'),
                  ][i]
                }
              </button>
            ),
          )}
        </>
      )}
      {!user && (
        <button disabled={busy} onClick={() => act(cloud.anonymous)}>
          {w('Anonymně', 'Anonymous', 'Anonym')}
        </button>
      )}
      {user && !user.anonymous && (
        <button disabled={busy} onClick={() => act(cloud.logout)}>
          {w('Odhlásit', 'Sign out', 'Abmelden')}
        </button>
      )}
      {message}
    </form>
  )
}
