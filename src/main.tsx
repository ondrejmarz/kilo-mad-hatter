import { createRoot } from 'react-dom/client'
import { useEffect, useState, useMemo } from 'react'
import { KiloApp, language } from './ui'
import { translator } from './ui/data'
import { createCloud, type State } from './cloud'
import { parseBackup, exportJson } from './transfer'
import { statistics, normalize, change, type Store } from './integration'
import { Account, Transfer, words } from './panels'
import './style.css'

const locale = language(navigator.language)
const key = 'kilo-local-v1'
const env = import.meta.env
const emulator = env.MODE === 'emulator'
const config = emulator
  ? { projectId: 'demo-kilo', apiKey: 'demo', appId: 'demo' }
  : env.VITE_FIREBASE_CONFIG
    ? JSON.parse(env.VITE_FIREBASE_CONFIG)
    : null
function today() {
  const d = new Date()
  return new Date(+d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}
function Root() {
  const [state, publish] = useState<State>()
  const [cloud] = useState(() => (config ? createCloud(config, publish, emulator) : null))
  const [local, set] = useState(() => {
    const raw = !cloud && localStorage.getItem(key)
    return normalize(
      raw ? parseBackup(raw) : { profile: null, entries: [], exercises: [], weights: [] },
      locale,
    )
  })
  const [day, tick] = useState(today)
  useEffect(() => {
    const timer = setInterval(() => tick(today()), 30000)
    return () => clearInterval(timer)
  }, [])
  const data = useMemo(() => (state ? normalize(state.data, locale) : local), [state?.data, local])
  const stats = useMemo(() => statistics(data, day), [data, day])
  const uid = state?.user?.uid
  const statuses = [...Object.values(state?.status ?? {}), ...Object.values(state?.writes ?? {})]
  const status = statuses.includes('failed')
    ? 'failed'
    : statuses.includes('pending')
      ? 'pending'
      : statuses.includes('cached')
        ? 'offline'
        : 'synced'
  if (cloud && !uid)
    return (
      <div className="ku">
        <h1>Kilo</h1>
        {state && (
          <Account key="signed-out" cloud={cloud} user={null} locale={locale} close={() => {}} />
        )}
      </div>
    )
  if (cloud && Object.keys(state?.status ?? {}).length < 4) return <div className="ku">Kilo …</div>
  function save(next: Store) {
    const json = exportJson(next)
    if (cloud && uid) cloud.commit(uid, data, next)
    else {
      localStorage.setItem(key, json)
      set(next)
    }
  }
  return (
    <Session
      key={uid ?? 'local'}
      {...{
        data,
        cloud,
        stats,
        status: status as 'pending' | 'synced' | 'failed' | 'offline',
        day,
        save,
        user: state?.user ?? null,
      }}
    />
  )
}
function Session({
  data,
  cloud,
  user,
  stats,
  status,
  day,
  save,
}: {
  data: Store
  cloud: ReturnType<typeof createCloud> | null
  user: State['user']
  stats: ReturnType<typeof statistics>
  status: Parameters<typeof KiloApp>[0]['status']
  day: string
  save: (next: Store) => void
}) {
  const [panel, open] = useState<'account' | 'transfer' | null>(null)
  const locale = data.profile.locale,
    t = translator(locale)
  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])
  const close = () => open(null)
  return (
    <>
      {!cloud && (
        <div className="local">
          {words(locale)('Pouze v tomto prohlížeči', 'Only in this browser', 'Nur in diesem Browser')}
        </div>
      )}
      <KiloApp
        {...data}
        stats={stats}
        today={day}
        status={status}
        anonymous={!!user?.anonymous}
        archived={data.exercises.filter((x) => x.archived).map((x) => x.id)}
        onOpen={open}
        onChange={(c) => save(change(data, c))}
      />
      {panel && (
        <dialog
          className="ku"
          ref={(d) => {
            if (d && !d.open) d.showModal()
          }}
          onCancel={close}
        >
          <div className="ku-bar">
            <h2>{t(panel)}</h2>
            <button aria-label={t('cancel')} style={{ width: 48 }} onClick={close}>
              ×
            </button>
          </div>
          {panel === 'account' ? (
            <Account {...{ cloud, user, locale, close }} />
          ) : (
            <Transfer {...{ data, save, close }} />
          )}
        </dialog>
      )}
    </>
  )
}
createRoot(document.getElementById('root')!).render(<Root />)
