import { initializeApp, type FirebaseOptions } from 'firebase/app'
import {
  getAuth,
  connectAuthEmulator,
  onAuthStateChanged,
  signInAnonymously,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  linkWithCredential,
  EmailAuthProvider,
  type User,
} from 'firebase/auth'
import {
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  connectFirestoreEmulator,
  doc,
  collection,
  onSnapshot,
  setDoc,
  deleteDoc,
  writeBatch,
  waitForPendingWrites,
  type SnapshotMetadata,
} from 'firebase/firestore'
import type { Profile, BodyWeight, Entry, Exercise } from '../model'

type Rows = { entries: Entry; exercises: Exercise; weights: BodyWeight }
type Kind = keyof Rows
export type Data = { profile: Profile | null } & { [K in Kind]: Rows[K][] }
export type Status = 'pending' | 'cached' | 'confirmed' | 'failed'
export interface State {
  user: { uid: string; anonymous: boolean; email: string | null } | null
  data: Data
  status: Partial<Record<keyof Data, Status>>
  writes: Record<string, Status>
  errors: Record<string, unknown>
}

function empty(user: User | null): State {
  return {
    user: user && { uid: user.uid, anonymous: user.isAnonymous, email: user.email },
    data: { profile: null, entries: [], exercises: [], weights: [] },
    status: {},
    writes: {},
    errors: {},
  }
}

function key(id: string) {
  if (!id || id.includes('/') || id === '.' || id === '..' || [...id].length > 500)
    throw new Error('cloud/invalid-id')
  return id
}

export function createCloud(config: FirebaseOptions, publish: (state: State) => void, emulator = false) {
  if (emulator && !config.projectId?.startsWith('demo-')) throw new Error('cloud/demo-required')
  const app = initializeApp(config, emulator ? 'kilo-demo' : 'kilo')
  const auth = getAuth(app)
  const db = initializeFirestore(app, {
    localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }),
    ignoreUndefinedProperties: true,
  })
  if (emulator) {
    connectAuthEmulator(auth, 'http://127.0.0.1:9099')
    connectFirestoreEmulator(db, '127.0.0.1', 8080)
  }

  let state = empty(null)
  let generation = 0
  let stops: (() => void)[] = []
  let busy = false
  let disposed = false
  let bootstrap = true
  const versions = new Map<string, number>()

  function bind(user: User | null) {
    const current = ++generation
    stops.forEach((stop) => stop())
    stops = []
    versions.clear()
    state = empty(user)
    publish(state)
    if (!user) return
    const root = doc(db, 'users', key(user.uid))
    const active = () => current === generation && auth.currentUser?.uid === user.uid
    function update(k: keyof Data, value: Data[keyof Data], meta: SnapshotMetadata) {
      if (!active()) return
      const status = meta.hasPendingWrites ? 'pending' : meta.fromCache ? 'cached' : 'confirmed'
      state = { ...state, data: { ...state.data, [k]: value }, status: { ...state.status, [k]: status } }
      publish(state)
    }
    const fail = (k: keyof Data) => (error: unknown) => {
      if (!active()) return
      state = {
        ...state,
        status: { ...state.status, [k]: 'failed' },
        errors: { ...state.errors, [k]: error },
      }
      publish(state)
    }
    const options = { includeMetadataChanges: true }
    stops.push(
      onSnapshot(
        root,
        options,
        (s) => update('profile', (s.data() as Profile | undefined) ?? null, s.metadata),
        fail('profile'),
      ),
    )
    for (const k of ['entries', 'weights', 'exercises'] as const) {
      stops.push(
        onSnapshot(
          collection(root, k),
          options,
          (s) => update(k, s.docs.map((d) => d.data()) as Data[Kind], s.metadata),
          fail(k),
        ),
      )
    }
  }

  async function account<T>(action: () => Promise<T>) {
    if (busy || disposed) throw new Error('cloud/unavailable')
    busy = true
    try {
      await auth.authStateReady()
      if (auth.currentUser) await waitForPendingWrites(db)
      return await action()
    } finally {
      busy = false
    }
  }
  async function start() {
    await auth.authStateReady()
    if (!bootstrap || disposed || auth.currentUser || busy || !navigator.onLine) return
    try {
      await account(() => signInAnonymously(auth))
    } catch (authError) {
      if (!disposed && !auth.currentUser) {
        state = { ...state, errors: { auth: authError } }
        publish(state)
      }
    }
  }
  const unsubscribe = onAuthStateChanged(auth, (user) => {
    if (disposed) return
    if (user) bootstrap = false
    bind(user)
    if (!user) void start()
  })
  window.addEventListener('online', start)

  function requireUser(uid: string) {
    const u = auth.currentUser
    if (disposed || !u || uid !== state.user?.uid || uid !== u.uid) throw new Error('cloud/stale-user')
    return u
  }
  async function write(uid: string, path: string, value: object | null) {
    requireUser(uid)
    if (busy) throw new Error('cloud/busy')
    const ref = doc(db, 'users/' + uid + path)
    const token = generation
    const version = (versions.get(path) ?? 0) + 1
    versions.set(path, version)
    function mark(status: Status, error?: unknown) {
      if (token !== generation || versions.get(path) !== version) return
      const errors = { ...state.errors }
      if (error) errors[path] = error
      else delete errors[path]
      state = { ...state, errors, writes: { ...state.writes, [path]: status } }
      publish(state)
    }
    mark('pending')
    try {
      await (value ? setDoc(ref, value) : deleteDoc(ref))
      mark('confirmed')
    } catch (error) {
      mark('failed', error)
      throw error
    }
  }
  return {
    commit(uid: string, before: Data, after: Data) {
      requireUser(uid)
      if (busy) throw Error('cloud/busy')
      const batch = writeBatch(db)
      const root = doc(db, 'users', uid)
      if (after.profile && before.profile !== after.profile) batch.set(root, after.profile)
      for (const kind of ['entries', 'exercises', 'weights'] as const) {
        const prev = new Map<string, object>(before[kind].map((row) => [row.id, row]))
        for (const row of after[kind]) {
          if (prev.get(row.id) !== row) batch.set(doc(root, kind, key(row.id)), row)
          prev.delete(row.id)
        }
        for (const id of prev.keys()) batch.delete(doc(root, kind, key(id)))
      }
      const token = generation
      const path = 'batch-' + crypto.randomUUID()
      function mark(status: Status) {
        if (token !== generation) return
        const writes = { ...state.writes }
        if (status === 'confirmed') delete writes[path]
        else writes[path] = status
        state = { ...state, writes }
        publish(state)
      }
      mark('pending')
      void batch.commit().then(
        () => mark('confirmed'),
        () => mark('failed'),
      )
    },
    start,
    anonymous: () => account(() => signInAnonymously(auth)),
    login: (email: string, password: string) =>
      account(() => signInWithEmailAndPassword(auth, email, password)),
    resetPassword: (email: string) => sendPasswordResetEmail(auth, email),
    link: (uid: string, email: string, password: string) =>
      account(async () => {
        const user = requireUser(uid)
        if (!user.isAnonymous) throw new Error('cloud/already-linked')
        const result = await linkWithCredential(user, EmailAuthProvider.credential(email, password))
        if (!disposed && auth.currentUser?.uid === uid) bind(result.user)
        return result
      }),
    logout: () =>
      account(() => {
        bootstrap = false
        return signOut(auth)
      }),
    profile: (uid: string, profile: Profile) => write(uid, '', profile),
    save: <K extends Kind>(uid: string, kind: K, row: Rows[K]) =>
      write(uid, '/' + kind + '/' + key(row.id), row),
    remove: (uid: string, kind: Kind, id: string) => write(uid, '/' + kind + '/' + key(id), null),
    dispose() {
      disposed = true
      unsubscribe()
      window.removeEventListener('online', start)
      bind(null)
    },
  }
}
