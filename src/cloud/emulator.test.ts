import { test, expect } from 'vitest'
import { initializeApp, deleteApp } from 'firebase/app'
import {
  getAuth,
  connectAuthEmulator,
  signInAnonymously,
  linkWithCredential,
  EmailAuthProvider,
} from 'firebase/auth'
import {
  getFirestore,
  connectFirestoreEmulator,
  doc,
  getDocFromServer,
  setDoc,
  deleteDoc,
  disableNetwork,
  enableNetwork,
  getDocFromCache,
} from 'firebase/firestore'

test.runIf(
  import.meta.env.FIRESTORE_EMULATOR_HOST || (globalThis as any).process.env.FIRESTORE_EMULATOR_HOST,
)(
  'local UID isolation and offline replay',
  async () => {
    async function client(name: string) {
      const app = initializeApp({ projectId: 'demo-kilo', apiKey: 'demo' }, name)
      const auth = getAuth(app)
      connectAuthEmulator(auth, 'http://127.0.0.1:9099')
      const db = getFirestore(app)
      connectFirestoreEmulator(db, '127.0.0.1', 8080)
      const { user } = await signInAnonymously(auth)
      return { app, db, user }
    }
    const a = await client('a'),
      b = await client('b')
    try {
      const path = 'users/' + a.user.uid
      const denied = { code: 'permission-denied' }
      const rows = {
        '': { locale: 'cs', sex: null, birthYear: 1990, radar: ['bench', 'squat', 'deadlift'] },
        '/weights/w': { id: 'w', date: '2026-01-01', kg: 80 },
        '/exercises/x': { id: 'x', name: 'X', mode: 'reps' },
        '/entries/e': {
          id: 'e',
          exerciseId: 'bench',
          date: null,
          sets: 2,
          reps: 8,
          kg: 90,
          rpe: 9,
          seconds: null,
          metres: null,
          sex: null,
          bodyKg: null,
          createdAt: 1,
        },
      }
      for (const [suffix, data] of Object.entries(rows)) {
        const own = doc(a.db, path + suffix),
          foreign = doc(b.db, path + suffix)
        await setDoc(own, data)
        expect((await getDocFromServer(own)).data()).toEqual(data)
        await expect(getDocFromServer(foreign)).rejects.toMatchObject(denied)
        await expect(setDoc(foreign, data)).rejects.toMatchObject(denied)
        await expect(deleteDoc(foreign)).rejects.toMatchObject(denied)
      }
      const ref = doc(a.db, path + '/entries/e')
      for (const patch of [{ rpe: 9.1 }, { kg: -2 }, { id: 'other' }, { sets: 0 }])
        await expect(setDoc(ref, { ...rows['/entries/e'], ...patch })).rejects.toMatchObject(denied)
      await disableNetwork(a.db)
      const pending = setDoc(ref, { ...rows['/entries/e'], kg: 95 })
      expect((await getDocFromCache(ref)).metadata.hasPendingWrites).toBe(true)
      await enableNetwork(a.db)
      await pending
      expect((await getDocFromServer(ref)).data()?.kg).toBe(95)
      const linked = await linkWithCredential(
        a.user,
        EmailAuthProvider.credential('local@example.com', 'test1234'),
      )
      expect(linked.user.uid).toBe(a.user.uid)
      await expect(
        linkWithCredential(b.user, EmailAuthProvider.credential('local@example.com', 'test1234')),
      ).rejects.toBeDefined()
      await deleteDoc(ref)
    } finally {
      await Promise.all([deleteApp(a.app), deleteApp(b.app)])
    }
  },
  30000,
)
