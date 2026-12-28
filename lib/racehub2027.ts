/**
 * Everything the Race Hub shows, for all 24 rounds, built once on the server.
 *
 * The page must redraw the moment a round is clicked, so nothing on it waits
 * for the network: `data/2027` is read here through `lib/season2027.ts` and
 * only the fields the four tabs display are handed to the browser.
 */
import {
  CALENDAR, getCircuit, getInsights, getPitwall, nextOrFinalRound,
  type CircuitMap, type CircuitYearly, type PitwallCompound, type PitwallStrategy,
} from './season2027'
import { dateRange, plannedSessions, type PlannedSession } from '@/components/fh27/dates'

/** The pole lap behind the Pitwall numbers, and where it ranked in its season. */
export interface HubAero {
  avg: number
  top: number
  min: number
  ft: number
  pole: string
  time: string
  avgR?: number
  topR?: number
  minR?: number
  ftR?: number
}

export interface HubPitwall {
  lv: number
  name: string
  note: string
  yr: number
  full: string
  ctx: string
  compounds: PitwallCompound[]
  strategies: PitwallStrategy[]
  /** True where the pole lap was set on a wet track, so the ranks mean nothing. */
  wetq: boolean
  aero: HubAero
}

export interface HubCircuit {
  description: string
  trackSpeed: string
  lastWinner: { name: string; year: number } | null
  firstGP: number | null
  circuitLength: string | null
  totalGPs: number | null
  mostWinsDriver: string | null
  mostWinsDriverCount: number | null
  mostWinsConstructor: string | null
  mostWinsConstructorCount: number | null
  mostPolesDriver: string | null
  mostPolesDriverCount: number | null
  mostPolesConstructor: string | null
  mostPolesConstructorCount: number | null
  /** LOW, MEDIUM or HIGH, or null where it has not been worked out. */
  gridImportance: string | null
  overtakes: CircuitYearly
  dnfs: CircuitYearly
}

export interface HubRound {
  round: number
  name: string
  full: string
  code: string
  flag: string
  circuit: string
  country: string
  /** The Friday of the weekend, as YYYY-MM-DD. */
  start: string
  /** "12 to 14 March 2027". */
  dates: string
  sprint: boolean
  tz: string
  lat: number
  lon: number
  map: CircuitMap
  sessions: PlannedSession[]
  /** Raw session list, so the countdown can work out the lock. */
  rawSessions: { name: string; start: string; duration?: number }[]
  o: HubCircuit | null
  pw: HubPitwall | null
}

/** Em dashes do not belong in interface copy. */
const tidy = (s: string) => s.replace(/ \u2014 /g, ', ')

function circuitView(round: number): HubCircuit | null {
  const c = getCircuit(round)
  if (!c) return null
  return {
    description: tidy(c.description ?? ''),
    trackSpeed: c.trackSpeed,
    lastWinner: c.lastWinner ? { name: c.lastWinner.name, year: c.lastWinner.year } : null,
    firstGP: c.firstGP ?? null,
    circuitLength: c.circuitLength ?? null,
    totalGPs: c.totalGPs ?? null,
    mostWinsDriver: c.mostWinsDriver ?? null,
    mostWinsDriverCount: c.mostWinsDriverCount ?? null,
    mostWinsConstructor: c.mostWinsConstructor ?? null,
    mostWinsConstructorCount: c.mostWinsConstructorCount ?? null,
    mostPolesDriver: c.mostPolesDriver ?? null,
    mostPolesDriverCount: c.mostPolesDriverCount ?? null,
    mostPolesConstructor: c.mostPolesConstructor ?? null,
    mostPolesConstructorCount: c.mostPolesConstructorCount ?? null,
    gridImportance: c.gridImportance ?? null,
    overtakes: c.overtakes,
    dnfs: c.dnfs,
  }
}

function pitwallView(round: number): HubPitwall | null {
  const p = getPitwall(round)
  if (!p) return null
  return {
    lv: p.lv,
    name: p.name,
    note: tidy(p.note),
    yr: p.yr,
    full: p.full,
    ctx: p.ctx,
    compounds: p.compounds,
    strategies: p.strategies,
    wetq: Boolean(p.wetq),
    aero: p.aero as HubAero,
  }
}

/** All 24 rounds, in order, with everything the four tabs read. */
export function hubRounds(): HubRound[] {
  return CALENDAR.map(c => ({
    round: c.round,
    name: c.name,
    full: c.full,
    code: c.code,
    flag: c.flag,
    circuit: c.circuit,
    country: c.country,
    start: c.start,
    dates: dateRange(c.start),
    sprint: c.sprint,
    tz: c.tz,
    lat: c.lat,
    lon: c.lon,
    map: c.map,
    sessions: plannedSessions(c),
    rawSessions: c.sessions,
    o: circuitView(c.round),
    pw: pitwallView(c.round),
  }))
}

export interface HubData {
  rounds: HubRound[]
  /** The round the strip marks as next, and the default selection. */
  nextRound: number
  /** The white mark on the bars: the average across every circuit. */
  benchmark: { ot: number; dnf: number }
}

export function hubData(now: number = Date.now()): HubData {
  return {
    rounds: hubRounds(),
    nextRound: nextOrFinalRound(now).round,
    benchmark: getInsights().allCircuitAverage,
  }
}
