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
  /** Why a team's official total differs from its results, where one does. */
  note?: string
}

export type PastSeasonYear = 2016 | 2017 | 2018 | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026
export const PAST_SEASONS: PastSeasonYear[] = [
  2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016,
]

/** One finished 2027 session, as `scripts/update-2027.mjs` stores it. */
export interface Result2027Row {
  driver: string
  team: string
  /** The grid slot, "PL" for the pit lane, or null where it is unknown. */
  grid: number | 'PL' | null
  position: number | 'DNF' | 'DNS' | 'DSQ' | 'NC'
  time?: string
  /** Only on a stand-in's row, since `grid.json` has no entry for them. */
  flag?: string
  code?: string
  number?: number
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

  const driverRow = (name: string, team: string, flag = ''): StandingRow => {
    let row = drivers.get(name)
    if (!row) {
      const g = byName.get(name)
      row = {
        name,
        team,
        color: g?.color ?? teamColor.get(team) ?? '#8A9AB0',
        flag: g?.flag ?? flag,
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
      add(driverRow(e.driver, e.team, e.flag), round, pts)
      add(conRow(e.team), round, pts)
    }

    for (const e of r.race ?? []) {
      const pts = typeof e.position === 'number' ? RACE_PTS[e.position] ?? 0 : 0
      const d = driverRow(e.driver, e.team, e.flag)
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

export interface LatestRace {
  season: number
  flag: string
  /** The short form, e.g. "Abu Dhabi". */
  name: string
  /** The top three, winner first. */
  podium: { name: string; last: string; code: string; number: number; colour: string; flag: string }[]
}

/** The last Grand Prix with a result: the 2026 finale until 2027 has one. */
export function latestRace(): LatestRace {
  const past = getPastSeason(2026)
  const results = getResults2027()
  const done = CALENDAR.filter(c => results[String(c.round)]?.race).pop()
  const surname = (name: string) => name.split(' ').slice(-1)[0]

  if (done) {
    const grid = getGrid()
    return {
      season: 2027,
      flag: done.flag,
      name: done.name,
      podium: results[String(done.round)].race!.slice(0, 3).map(e => {
        const g = grid.find(d => d.name === e.driver)
        return {
          name: e.driver,
          last: surname(e.driver),
          code: e.code ?? past.d.find(d => d.name === e.driver)?.code ?? '',
          number: g?.number ?? e.number ?? 0,
          colour: grid.find(d => d.team === e.team)?.color ?? '#8A9AB0',
          flag: g?.flag ?? e.flag ?? '',
        }
      }),
    }
  }

  const last = past.rounds[past.rounds.length - 1]
  return {
    season: 2026,
    flag: last.flag,
    name: last.full.replace(/ Grand Prix$/, ''),
    podium: (past.res[String(last.round)]?.r ?? []).slice(0, 3).map(z => {
      const d = past.d[z[0]]
      return {
        name: d.name, last: surname(d.name), code: d.code, number: d.num,
        colour: past.c[z[1]].color, flag: d.flag,
      }
    }),
  }
}

/* ── standings for any season the Standings page offers ────────────── */

/** A finished season's championship, in the shape the design's table reads. */
export function pastStandings(year: PastSeasonYear): Standings {
  const past = getPastSeason(year)
  const byRound = (c: Record<string, number>) =>
    Object.fromEntries(Object.entries(c).map(([k, v]) => [Number(k), v]))
  return {
    season: past.y,
    rounds: past.rounds.map(r => r.round),
    drivers: past.d.map(d => ({
      name: d.name, team: d.team, color: d.color, flag: d.flag,
      points: d.points, wins: d.wins, podiums: d.podiums, poles: d.poles,
      byRound: byRound(d.c),
    })),
    constructors: past.c.map(c => ({
      name: c.name, team: c.name, color: c.color, flag: c.flag,
      points: c.points, wins: c.wins, podiums: c.podiums, poles: c.poles,
      byRound: byRound(c.c),
    })),
  }
}

/**
 * The 2027 championship before a wheel has turned: all 22 drivers and all 11
 * teams on zero, listed in the order they finished 2026 so the table opens in
 * a sensible order rather than at random.
 */
export function emptyStandings2027(): Standings {
  const grid = getGrid()
  const past = getPastSeason(2026)
  const driverOrder = new Map(past.d.map((d, i) => [d.name, i]))
  const teamOrder = new Map(past.c.map((c, i) => [c.name, i]))

  const blank = (name: string, team: string, color: string, flag: string): StandingRow => ({
    name, team, color, flag, points: 0, wins: 0, podiums: 0, poles: 0, byRound: {},
  })

  const drivers = grid
    .map(d => blank(d.name, d.team, d.color, d.flag))
    .sort((a, b) => (driverOrder.get(a.name) ?? 99) - (driverOrder.get(b.name) ?? 99))

  const teams = Array.from(new Set(grid.map(d => d.team)))
  const constructors = teams
    .map(t => {
      const c = past.c.find(x => x.name === t)
      return blank(t, t, c?.color ?? grid.find(d => d.team === t)?.color ?? '#8A9AB0', c?.flag ?? '')
    })
    .sort((a, b) => (teamOrder.get(a.name) ?? 99) - (teamOrder.get(b.name) ?? 99))

  return { season: 2027, rounds: [], drivers, constructors }
}

/**
 * The championship for any season the Standings page offers. 2027 always lists
 * the whole grid, with whatever has been scored so far filled in, so a driver
 * who has not yet scored still has a row.
 */
export function seasonStandings(year: number): Standings {
  if (year !== 2027) return pastStandings(year as PastSeasonYear)

  const base = emptyStandings2027()
  const live = standings2027()
  if (!live.rounds.length) return base

  const merge = (blank: StandingRow[], scored: StandingRow[]) => {
    const rank = new Map(scored.map((r, i) => [r.name, i]))
    // A stand-in is not on the grid, so their row comes from the results.
    const extra = scored.filter(s => !blank.some(b => b.name === s.name))
    return blank
      .map(b => scored.find(s => s.name === b.name) ?? b)
      .concat(extra)
      .sort((a, b) => (rank.get(a.name) ?? 999) - (rank.get(b.name) ?? 999))
  }

  return {
    season: 2027,
    rounds: live.rounds,
    drivers: merge(base.drivers, live.drivers),
    constructors: merge(base.constructors, live.constructors),
  }
}

/** One row of a finished session, as the Race results table shows it. */
export interface RaceResultView {
  /** The classified position, or DNF, DSQ, NC or DNS. */
  position: number | string
  driver: string
  flag: string
  team: string
  color: string
  /** The grid slot, "PL" for the pit lane, or null where it is unknown. */
  grid: number | string | null
  /** The winner's race time, or the gap behind them. */
  time: string
  points: number
}

export interface RaceResultSet {
  round: number
  full: string
  flag: string
  circuit: string
  /** "6 Dec", as the season file stores it. */
  date: string
  /** True where a Sprint was also run that weekend. */
  hasSprint: boolean
  rows: RaceResultView[]
}

/** A finished season's race or sprint result, or null where there is none. */
export function pastRaceResult(
  year: PastSeasonYear, round: number, session: 'r' | 's',
): RaceResultSet | null {
  const past = getPastSeason(year)
  const meta = past.rounds.find(r => r.round === round)
  const res = past.res[String(round)]
  if (!meta || !res) return null

  const rows = res[session]
  if (!rows) return null
  return {
    round: meta.round,
    full: meta.full,
    flag: meta.flag,
    circuit: meta.cir,
    date: meta.date,
    hasSprint: Boolean(res.s),
    rows: rows.map(z => {
      const d = past.d[z[0]]
      const c = past.c[z[1]]
      return {
        position: z[3],
        driver: d.name,
        flag: d.flag,
        team: c.name,
        color: c.color,
        grid: z[2] ?? null,
        time: z[4] ?? '',
        points: z[5] ?? 0,
      }
    }),
  }
}

/** A finished 2027 race or sprint in the same shape, or null before the result. */
export function raceResult2027(round: number, session: 'r' | 's'): RaceResultSet | null {
  const meta = getRound(round)
  const res = getResults2027()[String(round)]
  const rows = session === 'r' ? res?.race : res?.sprint
  if (!meta || !rows) return null

  const grid = getGrid()
  const table = session === 'r' ? RACE_PTS : SPRINT_PTS
  return {
    round,
    full: meta.full,
    flag: meta.flag,
    circuit: meta.circuit,
    date: new Date(Date.parse(meta.start + 'T12:00:00Z') + 2 * 24 * HOUR)
      .toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })
      .replace('Sept', 'Sep'),
    hasSprint: Boolean(res.sprint),
    rows: rows.map(e => ({
      position: e.position,
      driver: e.driver,
      flag: grid.find(d => d.name === e.driver)?.flag ?? e.flag ?? '',
      team: e.team,
      color: grid.find(d => d.team === e.team)?.color ?? '#8A9AB0',
      grid: e.grid,
      time: e.time ?? '',
      points: typeof e.position === 'number' ? table[e.position] ?? 0 : 0,
    })),
  }
}

/* ── F1 Fantasy: chips, scoring and driver history ─────────────────── */

export interface Chip2027 {
  accent: string
  name: string
  what: string
  who: string
  when: string
}

/** One scoring table: a title, an optional note and its `[label, points]` rows. */
export interface ScoringTable {
  t: string
  n: string
  r: [string, number][]
}

export interface Fantasy2027 {
  chips: Chip2027[]
  scoringTables: ScoringTable[]
  scoringNotes: string[]
}

/** Em dashes do not belong in interface copy, so they read as commas. */
const tidy = (s: string) => s.replace(/ \u2014 /g, ', ')

/** Chip copy, the scoring tables and the scoring notes. */
export function fantasy2027(): Fantasy2027 {
  const f = readJson<{ chips: (Chip2027 & { sprintPick?: boolean })[]; scoringTables: ScoringTable[]; scoringNotes: string[] }>('fantasy.json')
  return {
    // `sprintPick` is dropped: the design shows no sprint pick label.
    chips: f.chips.map(c => ({
      accent: c.accent,
      name: c.name,
      what: tidy(c.what),
      who: tidy(c.who),
      when: tidy(c.when),
    })),
    scoringTables: f.scoringTables,
    scoringNotes: f.scoringNotes.map(tidy),
  }
}

export interface HistoryCircuit {
  name: string
  flag: string
  on2027Calendar: boolean
}

/** `[year, grid, finish, team, status]`. Grid may be "PL" for the pit lane. */
export type HistoryYear = [number, number | string | null, number | string | null, string, string]

/**
 * `[starts, average grid, average finish, best grid, best finish, podiums,
 * wins, DNF rate %, years, median grid, median finish]`.
 */
export type HistoryStats = [
  number, number, number, number | string, number | string,
  number, number, number, string, number, number,
]

export interface CircuitHistory {
  s: HistoryStats
  y: HistoryYear[]
}

interface HistoryFile {
  circuits: HistoryCircuit[]
  drivers: Record<string, Record<string, CircuitHistory>>
}

/** Every circuit the career history covers, in the order the design lists it. */
export function historyCircuits(): HistoryCircuit[] {
  return readJson<HistoryFile>('driver-history.json').circuits
}

/** Every driver the career history covers, sorted by surname. */
export function historyDrivers(): string[] {
  const last = (n: string) => n.split(' ').slice(-1)[0]
  return Object.keys(readJson<HistoryFile>('driver-history.json').drivers)
    .sort((a, b) => last(a).localeCompare(last(b)))
}

/**
 * Every team in the career history with its colour, taken from the season
 * files so a team looks the same here as it does in the standings.
 */
export function teamColours(): Record<string, string> {
  // Minardi left before the oldest season on the site.
  const out: Record<string, string> = { Minardi: '#8A8A8A' }
  for (const year of PAST_SEASONS.slice().reverse()) {
    for (const c of getPastSeason(year).c) out[c.name] = c.color
  }
  for (const d of getGrid()) out[d.team] = d.color
  return out
}

/**
 * One driver's record at every circuit, indexed the same way as
 * `historyCircuits()`. `null` means that driver has never raced there.
 */
export function driverHistory(name: string): (CircuitHistory | null)[] | null {
  const file = readJson<HistoryFile>('driver-history.json')
  const rows = file.drivers[name]
  if (!rows) return null
  return file.circuits.map((_, i) => rows[String(i)] ?? null)
}
