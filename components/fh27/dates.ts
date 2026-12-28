/**
 * Date and session helpers for the 2027 design, ported from the wireframe.
 *
 * Everything works in UTC off `start`, the Friday of a race weekend, so the
 * server and the browser always agree on what a date says.
 */
import type { Round2027, Session2027 } from '@/lib/season2027'

const DAY = 86_400_000

/** Day `n` of a race weekend, counting the Friday as 0. */
export function dayOf(start: string, n: number): Date {
  return new Date(Date.parse(start + 'T12:00:00Z') + n * DAY)
}

/** "Fri 12 Mar". */
export function shortDay(d: Date): string {
  return d
    .toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' })
    .replace(',', '')
    .replace('Sept', 'Sep')
}

/** "12 to 14 March 2027", the design's long form. */
export function dateRange(start: string): string {
  const a = dayOf(start, 0)
  const b = dayOf(start, 2)
  const f = (d: Date, o: Intl.DateTimeFormatOptions) =>
    d.toLocaleDateString('en-GB', { ...o, timeZone: 'UTC' })
  return a.getUTCMonth() === b.getUTCMonth()
    ? `${a.getUTCDate()} to ${f(b, { day: 'numeric', month: 'long', year: 'numeric' })}`
    : `${f(a, { day: 'numeric', month: 'long' })} to ${f(b, { day: 'numeric', month: 'long', year: 'numeric' })}`
}

/** "12–14 Mar", for the calendar grid. */
export function shortRange(start: string): string {
  const a = dayOf(start, 0)
  const b = dayOf(start, 2)
  const mon = (d: Date) =>
    d.toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' }).replace('Sept', 'Sep')
  return a.getUTCMonth() === b.getUTCMonth()
    ? `${a.getUTCDate()}\u2013${b.getUTCDate()} ${mon(b)}`
    : `${a.getUTCDate()} ${mon(a)}\u2013${b.getUTCDate()} ${mon(b)}`
}

/** "Dec 28, 2026" as the articles store it, to "28 December 2026". */
const MONTHS: Record<string, string> = {
  Jan: 'January', Feb: 'February', Mar: 'March', Apr: 'April', May: 'May', Jun: 'June',
  Jul: 'July', Aug: 'August', Sep: 'September', Oct: 'October', Nov: 'November', Dec: 'December',
}
export function longDate(s: string): string {
  const [m, d, y] = s.replace(',', '').split(' ')
  return `${d} ${MONTHS[m] ?? m} ${y}`
}

/** The session the F1 Fantasy lock falls on: the Sprint, or Qualifying. */
export function lockIndex(sprint: boolean): number {
  return sprint ? 2 : 3
}

export const LOCK_LABEL = 'F1 Fantasy Team Lock'

/** The five sessions of a weekend, and which day each falls on. */
const PLAN: Record<'s' | 'n', [string, number][]> = {
  s: [['Practice 1', 0], ['Sprint Qualifying', 0], ['Sprint', 1], ['Qualifying', 1], ['Race', 2]],
  n: [['Practice 1', 0], ['Practice 2', 0], ['Practice 3', 1], ['Qualifying', 1], ['Race', 2]],
}

export interface PlannedSession {
  name: string
  /** The day the session falls on, e.g. "Fri 12 Mar". */
  day: string
  /** The ISO instant, once the official timetable is published. */
  start?: string
  duration?: number
  /** True for the session the F1 Fantasy lock falls on. */
  lock: boolean
}

/**
 * The weekend's sessions. `calendar.json` ships `sessions: []` until the
 * official times are published, so until then only the day is known and the
 * page shows "To be confirmed" rather than a guessed time.
 */
export function plannedSessions(round: Pick<Round2027, 'start' | 'sprint' | 'sessions'>): PlannedSession[] {
  const lock = lockIndex(round.sprint)
  if (round.sessions.length) {
    return round.sessions.map((s: Session2027, i) => ({
      name: s.name,
      day: shortDay(new Date(s.start)),
      start: s.start,
      duration: s.duration,
      lock: i === lock,
    }))
  }
  return PLAN[round.sprint ? 's' : 'n'].map(([name, d], i) => ({
    name,
    day: shortDay(dayOf(round.start, d)),
    lock: i === lock,
  }))
}

/** Whole days until the Friday of the weekend, never below zero. */
export function daysUntil(start: string, now: number): number {
  return Math.max(0, Math.ceil((Date.parse(start + 'T00:00:00Z') - now) / DAY))
}
