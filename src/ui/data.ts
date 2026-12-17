import type { Locale, Mode, Entry } from '../model'

export const labels = {
  home: ['Přehled', 'Overview', 'Übersicht'],
  log: ['Deník', 'Log', 'Tagebuch'],
  add: ['Zapsat', 'Record', 'Eintragen'],
  catalog: ['Cviky', 'Exercises', 'Übungen'],
  profile: ['Profil', 'Profile', 'Profil'],
  bench: ['Benč', 'Bench press', 'Bankdrücken'],
  squat: ['Dřep', 'Squat', 'Kniebeuge'],
  deadlift: ['Mrtvola', 'Deadlift', 'Kreuzheben'],
  military: ['Military press', 'Military press', 'Schulterdrücken'],
  pullup: ['Shyby', 'Pull-ups', 'Klimmzüge'],
  pushup: ['Kliky', 'Push-ups', 'Liegestütze'],
  dip: ['Dipy', 'Dips', 'Dips'],
  incline: ['Šikmý benč', 'Incline bench', 'Schrägbankdrücken'],
  rdl: ['Rumunský mrtvý tah', 'Romanian deadlift', 'Rumänisches Kreuzheben'],
  row: ['Přítahy v předklonu', 'Bent-over row', 'Vorgebeugtes Rudern'],
  curl: ['Bicepsový zdvih', 'Biceps curl', 'Bizepscurl'],
  legpress: ['Leg press', 'Leg press', 'Beinpresse'],
  weight: ['Činka', 'Weights', 'Gewichte'],
  reps: ['Opakování', 'Reps', 'Wiederholungen'],
  weightedBody: ['Zátěž / dopomoc', 'Load / assistance', 'Zusatzgewicht / Hilfe'],
  time: ['Čas (s)', 'Time (s)', 'Zeit (s)'],
  distance: ['Vzdálenost (m)', 'Distance (m)', 'Strecke (m)'],
  sets: ['Série', 'Sets', 'Sätze'],
  date: ['Datum', 'Date', 'Datum'],
  save: ['Uložit', 'Save', 'Speichern'],
  edit: ['Upravit', 'Edit', 'Bearbeiten'],
  remove: ['Smazat', 'Delete', 'Löschen'],
  confirm: ['Smazat zápis?', 'Delete entry?', 'Eintrag löschen?'],
  all: ['Vše', 'All', 'Alle'],
  empty: ['Zatím bez záznamů', 'No records yet', 'Noch keine Einträge'],
  invalid: ['Zkontrolujte hodnoty', 'Check the values', 'Werte prüfen'],
  failed: ['Chyba zápisu', 'Write failed', 'Speicherfehler'],
  pending: ['Čeká', 'Pending', 'Ausstehend'],
  synced: ['Uloženo', 'Saved', 'Gespeichert'],
  offline: ['Offline', 'Offline', 'Offline'],
  sex: ['Pohlaví', 'Sex', 'Geschlecht'],
  male: ['Muž', 'Male', 'Männlich'],
  female: ['Žena', 'Female', 'Weiblich'],
  year: ['Rok narození', 'Birth year', 'Geburtsjahr'],
  body: ['Tělesná váha (kg)', 'Body weight (kg)', 'Körpergewicht (kg)'],
  language: ['Jazyk', 'Language', 'Sprache'],
  name: ['Název', 'Name', 'Name'],
  mode: ['Typ', 'Type', 'Typ'],
  variant: ['Varianta cviku', 'Variant of', 'Variante von'],
  archive: ['Archivovat', 'Archive', 'Archivieren'],
  restore: ['Obnovit', 'Restore', 'Reaktivieren'],
  goal: ['Cíl', 'Goal', 'Ziel'],
  history: ['Historické maximum', 'All-time best', 'Bestleistung'],
  form: ['Forma · 90 dní', 'Form · 90 days', 'Form · 90 Tage'],
  total: ['Odhad totalu', 'Estimated total', 'Geschätzte Gesamtleistung'],
  missing: ['Chybí', 'Missing', 'Fehlt'],
  activity: ['Aktivita', 'Activity', 'Aktivität'],
  axes: ['Osy radaru (min. 3)', 'Radar axes (min. 3)', 'Radarachsen (mind. 3)'],
  unknown: ['Chybí ověřený standard', 'Verified standard missing', 'Geprüfter Standard fehlt'],
  low: ['Nižší přesnost odhadu', 'Less reliable estimate', 'Ungenauere Schätzung'],
  account: ['Účet', 'Account', 'Konto'],
  transfer: ['Import a export', 'Import and export', 'Import und Export'],
  risk: [
    'Propojte účet, jinak můžete ztratit přístup.',
    'Link your account to avoid losing access.',
    'Konto verknüpfen, um Zugriff zu behalten.',
  ],
  daily: ['Denní maximum e1RM', 'Daily peak e1RM', 'Tagesbestwert e1RM'],
  cancel: ['Zrušit', 'Cancel', 'Abbrechen'],
  sign: ['Změnit znaménko', 'Change sign', 'Vorzeichen wechseln'],
} satisfies Record<string, [string, string, string]>
export type Key = keyof typeof labels
export function language(tag = ''): Locale {
  const code = tag.toLowerCase().split('-')[0]
  return code === 'cs' || code === 'de' ? code : 'en'
}
export const translator = (locale: Locale) => (k: Key) => labels[k][{ cs: 0, en: 1, de: 2 }[locale]]
export function numberOf(raw: string) {
  return /^[+-]?\d+(?:[.,]\d+)?$/.test(raw.trim()) && Number.isFinite(Number(raw.replace(',', '.')))
    ? Number(raw.replace(',', '.'))
    : NaN
}
export type Fields = Pick<Entry, 'sets' | 'reps' | 'kg' | 'rpe' | 'seconds' | 'metres'>
export function parse(mode: Mode, read: (key: keyof Fields) => string): Fields | null {
  const n = (k: keyof Fields) => numberOf(read(k))
  const sets = n('sets'),
    reps = ['time', 'distance'].includes(mode) ? null : n('reps')
  const kg = ['weight', 'weightedBody'].includes(mode) ? n('kg') : null
  const seconds = mode === 'time' ? n('seconds') : null,
    metres = mode === 'distance' ? n('metres') : null
  const rpe = read('rpe').trim() ? n('rpe') : null
  if (
    [sets, reps].some((x) => x !== null && (!Number.isSafeInteger(x) || x <= 0)) ||
    [seconds, metres].some((x) => x !== null && !(x > 0)) ||
    (kg !== null && (!Number.isFinite(kg) || (mode === 'weight' ? kg <= 0 : kg === 0))) ||
    (rpe !== null && (!Number.isInteger(2 * rpe) || rpe < 1 || rpe > 10))
  )
    return null
  return { sets, reps, kg, rpe, seconds, metres }
}
