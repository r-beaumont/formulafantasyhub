/**
 * The single way every page reads the 2027 data in `data/2027`.
 *
 * Everything here runs on the server only. The JSON files are large (the
 * circuit maps, the driver history and the past seasons together are well over
 * a megabyte), so they are read with `fs` and cached per file on first use.
 * A page must pick out the fields it shows and pass only those to the browser.
 *
 * The 2026 season and everything before it stay in `lib/raceResults.ts` and
 * `lib/seasonStats.ts`. Nothing in this file touches them.
 */
import fs from 'node:fs'
import path from 'node:path'

const DIR = path.join(process.cwd(), 'data', '2027')

const cache = new Map<string, unknown>()

function readJson<T>(file: string): T {
  const hit = cache.get(file)
  if (hit !== undefined) return hit as T
  const value = JSON.parse(fs.readFileSync(path.join(DIR, file), 'utf8')) as T
  cache.set(file, value)
  return value
}

/* ── types ─────────────────────────────────────────────────────────── */

/** A circuit outline drawn into a 400 x 260 viewBox. */
export interface CircuitMap {
  d: string
  start: [number, number]
  name: string
}

/**
 * A timed session. `calendar.json` ships `sessions: []` for every round until
 * the official 2027 timetable is published, so pages must handle the empty
 * case rather than guess a time.
 */
export interface Session2027 {
  name: string
  /** ISO 8601 instant the session starts. */
  start: string
  /** Scheduled length in minutes. */
  duration?: number
}

export interface Round2027 {
  round: number
  name: string
  full: string
  code: string
  flag: string
  circuit: string
  country: string
  /** The Friday of the race weekend, as YYYY-MM-DD. */
  start: string
  sprint: boolean
  tz: string
  lat: number
  lon: number
  map: CircuitMap
  sessions: Session2027[]
}

export interface CircuitYearly {
  y2023: number | null
  y2024: number | null
  y2025: number | null
  y2026: number | null
  avg: number
}

export interface Circuit2027 {
  name: string
  description: string
  trackSpeed: string
  lastWinner: { name: string; year: number; number: number; teamColor: string; flag: string } | null
  firstGP: number
  circuitLength: string
  mostWinsDriver: string
  mostWinsDriverCount: number
  mostWinsConstructor: string
  mostWinsConstructorCount: number
  totalGPs: number
  mostPolesDriver: string
  mostPolesDriverCount: number
  mostPolesConstructor: string
  mostPolesConstructorCount: number
  lastYear: number | null
  gridImportance: string
  overtakes: CircuitYearly
  dnfs: CircuitYearly
}

export interface PitwallCompound {
  name: string
  code: string
  pct: number
  start: number
  long: [number, string]
}

export interface PitwallStrategy {
  label: string
  name: string
  st: [string, number, number][]
  note: string
}

export interface Pitwall2027 {
  /** Downforce level, 1 (low) to 5 (high). */
  lv: number
  name: string
  note: string
  /** The season the data behind this entry comes from. */
  yr: number
  full: string
  ctx: string
  compounds: PitwallCompound[]
  strategies: PitwallStrategy[]
  wetq: unknown
  aero: unknown
}

export interface GridDriver {
  name: string
  team: string
  color: string
  flag: string
  number: number
}

export interface InsightsCircuitRow {
  circuit: string
  flag: string
  y2023: number | null
  y2024: number | null
  y2025: number | null
  y2026: number | null
}

export interface Insights2027 {
  overtakes: InsightsCircuitRow[]
  dnfs: InsightsCircuitRow[]
  overtakingDifficulty: unknown
  rainRisk: unknown
  /** The white mark on the bars: the average across every circuit. */
  allCircuitAverage: { ot: number; dnf: number }
}

export interface SeasonDriver {
  name: string
  code: string
  flag: string
  points: number
  wins: number
  podiums: number
  poles: number
  /** Points per round, keyed by round number. */
  c: Record<string, number>
  num: number
  team: string
  color: string
}

export interface SeasonConstructor {
  name: string
  color: string
  flag: string
  points: number
  wins: number
  podiums: number
  poles: number
  c: Record<string, number>
}

export interface SeasonRound {
  round: number
  full: string
  flag: string
  code: string
  date: string
  sprint: boolean
  /** Three-letter code of the Grand Prix winner. */
  win: string
  cir: string
}

/** `[driver index, team index, grid, position or status, time or gap, points]` */
export type SeasonResultRow = [number, number, number, number | string, string, number]

export interface PastSeason {
  y: number
  rounds: SeasonRound[]
  d: SeasonDriver[]
  c: SeasonConstructor[]
  res: Record<string, { r?: SeasonResultRow[]; s?: SeasonResultRow[] }>
}

export type PastSeasonYear = 2023 | 2024 | 2025 | 2026
export const PAST_SEASONS: PastSeasonYear[] = [2026, 2025, 2024, 2023]

/** One finished 2027 session, as typed into `results-2027.json`. */
export interface Result2027Row {
  driver: string
  team: string
  grid: number
  position: number | 'DNF' | 'DNS' | 'DSQ' | 'NC'
  time?: string
}

export interface Round2027Results {
  pole?: string
  sprint?: Result2027Row[]
  race?: Result2027Row[]
}

/* ── getters ───────────────────────────────────────────────────────── */

/** The 24 rounds of 2027, in order. */
export const CALENDAR: Round2027[] = readJson<Round2027[]>('calendar.json')

export function getRound(round: number): Round2027 | null {
  return CALENDAR.find(r => r.round === round) ?? null
}

/** Circuit snapshot for a 2027 round, or null where there is no entry. */
export function getCircuit(round: number): Circuit2027 | null {
  return readJson<Record<string, Circuit2027>>('circuits.json')[String(round)] ?? null
}

/**
 * Pitwall data for a 2027 round. Rounds 9 (Portugal) and 17 (Türkiye) have no
 * entry on purpose, because Formula 1 has not raced there recently enough.
 */
export function getPitwall(round: number): Pitwall2027 | null {
  return readJson<Record<string, Pitwall2027>>('pitwall.json')[String(round)] ?? null
}

/** The 22 drivers and 11 teams of the 2027 grid. */
export function getGrid(): GridDriver[] {
  return readJson<GridDriver[]>('grid.json')
}

export function getInsights(): Insights2027 {
  return readJson<Insights2027>('insights.json')
}

/** Chip copy and the F1 Fantasy scoring tables. */
export function getFantasy(): { chips: unknown; scoringTables: unknown; scoringNotes: unknown } {
  return readJson('fantasy.json')
}

/** `drivers[name][circuitIndex]` career history. Read it only when shown. */
export function getDriverHistory(): { circuits: unknown; drivers: Record<string, unknown> } {
  return readJson('driver-history.json')
}

/** A past season. Loaded from disk the first time that year is asked for. */
export function getPastSeason(year: PastSeasonYear): PastSeason {
  return readJson<PastSeason>(path.join('seasons', `${year}.json`))
}

/** Every finished 2027 round, keyed by round number. Empty before round 1. */
export function getResults2027(): Record<string, Round2027Results> {
  return readJson<Record<string, Round2027Results>>('results-2027.json')
}

/* ── the next race ─────────────────────────────────────────────────── */

const HOUR = 3600_000

/**
 * When a round is over for the site's purposes: 12 hours after the Race
 * session ends, or, while the official times are unknown, 12:00 UTC on the
 * Monday after the race weekend.
 */
function roundEndsAt(r: Round2027): number {
  const race = r.sessions.find(s => s.name === 'Race')
  if (race?.start) {
    const end = Date.parse(race.start) + (race.duration ?? 0) * 60_000
    if (!Number.isNaN(end)) return end + 12 * HOUR
  }
  // `start` is the Friday, so the Monday after is three days later.
  const friday = new Date(r.start + 'T00:00:00Z')
  return Date.UTC(
    friday.getUTCFullYear(),
    friday.getUTCMonth(),
    friday.getUTCDate() + 3,
    12, 0, 0, 0,
  )
}

/** The first round whose race has not ended, or null once 2027 is over. */
export function nextRound(now: Date | number = Date.now()): Round2027 | null {
  const t = typeof now === 'number' ? now : now.getTime()
  return CALENDAR.find(r => roundEndsAt(r) > t) ?? null
}

/** The next race, falling back to the final round once the season is over. */
export function nextOrFinalRound(now: Date | number = Date.now()): Round2027 {
  return nextRound(now) ?? CALENDAR[CALENDAR.length - 1]
}

/* ── 2027 standings, worked out from the results ───────────────────── */

const RACE_PTS: Record<number, number> = { 1: 25, 2: 18, 3: 15, 4: 12, 5: 10, 6: 8, 7: 6, 8: 4, 9: 2, 10: 1 }
const SPRINT_PTS: Record<number, number> = { 1: 8, 2: 7, 3: 6, 4: 5, 5: 4, 6: 3, 7: 2, 8: 1 }

export interface StandingRow {
  name: string
  team: string
  color: string
  flag: string
  points: number
  wins: number
  podiums: number
  poles: number
  /** Points per round, keyed by round number. */
  byRound: Record<number, number>
}

export interface Standings {
  season: number
  /** The rounds that have been scored, in order. */
  rounds: number[]
  drivers: StandingRow[]
  constructors: StandingRow[]
}

/**
 * The 2027 championship, worked out from `results-2027.json`. Points are never
 * typed in. Ties are broken by countback on Grand Prix finishes, the same rule
 * `lib/seasonStats.ts` uses for 2026.
 */
export function standings2027(): Standings {
  const results = getResults2027()
  const grid = getGrid()
  const byName = new Map(grid.map(d => [d.name, d]))
  const teamColor = new Map(grid.map(d => [d.team, d.color]))

  const rounds = Object.keys(results)
    .map(Number)
    .filter(n => Number.isFinite(n))
    .sort((a, b) => a - b)

  const drivers = new Map<string, StandingRow>()
  const constructors = new Map<string, StandingRow>()
  const gpFinishes = new Map<string, number[]>()

  const driverRow = (name: string, team: string): StandingRow => {
    let row = drivers.get(name)
    if (!row) {
      const g = byName.get(name)
      row = {
        name,
        team,
        color: g?.color ?? teamColor.get(team) ?? '#8A9AB0',
        flag: g?.flag ?? '',
        points: 0, wins: 0, podiums: 0, poles: 0, byRound: {},
      }
      drivers.set(name, row)
    }
    return row
  }
  const conRow = (team: string): StandingRow => {
    let row = constructors.get(team)
    if (!row) {
      row = {
        name: team, team,
        color: teamColor.get(team) ?? '#8A9AB0',
        flag: '',
        points: 0, wins: 0, podiums: 0, poles: 0, byRound: {},
      }
      constructors.set(team, row)
    }
    return row
  }
  const add = (row: StandingRow, round: number, pts: number) => {
    row.points += pts
    row.byRound[round] = (row.byRound[round] ?? 0) + pts
  }

  for (const round of rounds) {
    const r = results[String(round)]

    for (const e of r.sprint ?? []) {
      const pts = typeof e.position === 'number' ? SPRINT_PTS[e.position] ?? 0 : 0
      add(driverRow(e.driver, e.team), round, pts)
      add(conRow(e.team), round, pts)
    }

    for (const e of r.race ?? []) {
      const pts = typeof e.position === 'number' ? RACE_PTS[e.position] ?? 0 : 0
      const d = driverRow(e.driver, e.team)
      const c = conRow(e.team)
      add(d, round, pts)
      add(c, round, pts)
      if (typeof e.position === 'number') {
        if (e.position === 1) { d.wins++; c.wins++ }
        if (e.position <= 3) { d.podiums++; c.podiums++ }
        for (const key of [e.driver, e.team]) {
          const list = gpFinishes.get(key) ?? []
          list.push(e.position)
          gpFinishes.set(key, list)
        }
      }
    }

    if (r.pole) {
      const g = byName.get(r.pole)
      driverRow(r.pole, g?.team ?? '').poles++
    }
  }

  const countback = (a: string, b: string) => {
    const fa = gpFinishes.get(a) ?? []
    const fb = gpFinishes.get(b) ?? []
    for (let p = 1; p <= 22; p++) {
      const diff = fb.filter(x => x === p).length - fa.filter(x => x === p).length
      if (diff) return diff
    }
    return 0
  }

  return {
    season: 2027,
    rounds,
    drivers: Array.from(drivers.values()).sort((a, b) => b.points - a.points || countback(a.name, b.name)),
    constructors: Array.from(constructors.values()).sort((a, b) => b.points - a.points || countback(a.team, b.team)),
  }
}

/**
 * The standings the site shows by default: the final 2026 table until the
 * first 2027 round is scored, then 2027. Adding a round to
 * `data/2027/results-2027.json` switches it over on its own. No code change.
 */
export function homeStandings(): Standings {
  const s = standings2027()
  if (s.rounds.length) return s

  const past = getPastSeason(2026)
  return {
    season: past.y,
    rounds: past.rounds.map(r => r.round),
    drivers: past.d.map(d => ({
      name: d.name, team: d.team, color: d.color, flag: d.flag,
      points: d.points, wins: d.wins, podiums: d.podiums, poles: d.poles,
      byRound: Object.fromEntries(Object.entries(d.c).map(([k, v]) => [Number(k), v])),
    })),
    constructors: past.c.map(c => ({
      name: c.name, team: c.name, color: c.color, flag: c.flag,
      points: c.points, wins: c.wins, podiums: c.podiums, poles: c.poles,
      byRound: Object.fromEntries(Object.entries(c.c).map(([k, v]) => [Number(k), v])),
    })),
  }
}

/** The last Grand Prix of 2026, with the winner's full name. */
export function lastRaceOf2026(): { full: string; flag: string; name: string; winner: string } {
  const past = getPastSeason(2026)
  const last = past.rounds[past.rounds.length - 1]
  const winner = past.d.find(d => d.code === last.win)
  return {
    full: last.full,
    flag: last.flag,
    name: last.full.replace(/ Grand Prix$/, ''),
    winner: winner?.name ?? last.win,
  }
}
