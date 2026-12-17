import { expect, test, vi } from 'vitest'
import { createCloud, type State } from './index'
const mock = vi.hoisted(() => ({
  auth: { currentUser: { uid: 'alice' }, authStateReady: async () => {} },
  change: vi.fn(),
  snapshots: [] as Function[],
  write: vi.fn(),
}))
vi.mock('firebase/app', () => ({ initializeApp: () => ({}) }))
vi.mock('firebase/auth', () => ({
  getAuth: () => mock.auth,
  onAuthStateChanged: (_: unknown, cb: Function) => {
    mock.change.mockImplementation(cb as any)
    return vi.fn()
  },
}))
vi.mock('firebase/firestore', () => ({
  initializeFirestore: vi.fn(),
  persistentLocalCache: vi.fn(),
  persistentMultipleTabManager: vi.fn(),
  doc: (_: unknown, path: string) => path,
  collection: vi.fn(),
  setDoc: mock.write,
  onSnapshot: (_: unknown, _opts: unknown, cb: Function) => {
    mock.snapshots.push(cb)
    return vi.fn()
  },
}))
test('rejects non-demo emulator config', () => {
  expect(() => createCloud({ projectId: 'live' }, vi.fn(), true)).toThrow('demo-required')
})
test('tracks writes and ignores late snapshots after switching UID', async () => {
  vi.stubGlobal('window', { addEventListener: vi.fn(), removeEventListener: vi.fn() })
  let state!: State
  const cloud = createCloud({}, (s) => (state = s))
  mock.change(mock.auth.currentUser)
  const row = { id: 'w', date: '2026-01-01', kg: 80 }
  const pending = cloud.save('alice', 'weights', row)
  expect(state.writes['/weights/w']).toBe('pending')
  await pending
  expect(mock.write).toHaveBeenCalledWith('users/alice/weights/w', row)
  expect(state.writes['/weights/w']).toBe('confirmed')
  mock.write.mockRejectedValueOnce(new Error('denied'))
  await expect(cloud.save('alice', 'weights', row)).rejects.toThrow('denied')
  expect(state.writes['/weights/w']).toBe('failed')
  const snapshot = { docs: [{ data: () => row }], metadata: { fromCache: true } }
  mock.snapshots[2](snapshot)
  expect(state.status.weights).toBe('cached')
  mock.auth.currentUser = { uid: 'bob' }
  mock.change(mock.auth.currentUser)
  mock.snapshots[2](snapshot)
  expect(state.data.weights).toEqual([])
  expect(state.errors).toEqual({})
  await expect(cloud.remove('alice', 'weights', 'w')).rejects.toThrow('stale-user')
  expect(() => cloud.remove('bob', 'weights', 'a/b')).toThrow('invalid-id')
  cloud.dispose()
  vi.unstubAllGlobals()
})
