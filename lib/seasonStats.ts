/**
 * lib/seasonStats.ts
 * Single source of truth for all 2026 season statistics.
 * Everything is calculated from RACE_WEEKENDS in lib/raceResults.ts.
 * No stats are hardcoded anywhere else on the site.
 */

import { RACE_WEEKENDS } from './raceResults'
import { SEASON_CALENDAR } from './races'

// ── Scoring ───────────────────────────────────────────────────────────────────
const RACE_PTS: Record<number, number> = { 1:25,2:18,3:15,4:12,5:10,6:8,7:6,8:4,9:2,10:1 }
const SPRINT_PTS: Record<number, number> = { 1:8,2:7,3:6,4:5,5:4,6:3,7:2,8:1 }

// ── Interfaces ────────────────────────────────────────────────────────────────
export interface DriverStats {
  name: string
  team: string
  teamColor: string
  points: number
  wins: number
  podiums: number
  poles: number
  sprintWins: number
  sprintPodiums: number
  dnfs: number
}

export interface ConstructorStats {
  team: string
  points: number
  wins: number
  podiums: number
}

export interface SeasonStats {
  drivers: DriverStats[]
  constructors: ConstructorStats[]
  mostWins: string[]
  mostPoles: string[]
  mostPodiums: string[]
  driversLeader: string
  constructorsLeader: string
}

// ── Calculation ───────────────────────────────────────────────────────────────
export function calculateSeasonStats(): SeasonStats {
  const completedRounds = SEASON_CALENDAR.filter(r => r.completed && !r.calledOff)

  const dMap: Record<string, DriverStats> = {}
  const cMap: Record<string, ConstructorStats> = {}

  function ensureDriver(name: string, team: string, teamColor: string) {
    if (!dMap[name]) dMap[name] = { name, team, teamColor, points: 0, wins: 0, podiums: 0, poles: 0, sprintWins: 0, sprintPodiums: 0, dnfs: 0 }
  }
  function ensureCon(team: string) {
    if (!cMap[team]) cMap[team] = { team, points: 0, wins: 0, podiums: 0 }
  }

  for (const calR of completedRounds) {
    const w = RACE_WEEKENDS[calR.round]
    if (!w) continue

    // ── Main race ──
    for (const r of (w.race || [])) {
      ensureDriver(r.name, r.team, r.team_colour)
      ensureCon(r.team)
      const pts = RACE_PTS[r.position] || 0
      dMap[r.name].points += pts
      cMap[r.team].points += pts
      if (r.position === 1) { dMap[r.name].wins++;    cMap[r.team].wins++ }
      if (r.position <= 3) { dMap[r.name].podiums++; cMap[r.team].podiums++ }
    }

    // ── Sprint race ──
    for (const r of (w.sprintRace || [])) {
      ensureDriver(r.name, r.team, r.team_colour)
      ensureCon(r.team)
      const pts = SPRINT_PTS[r.position] || 0
      dMap[r.name].points += pts
      cMap[r.team].points += pts
      if (r.position === 1) dMap[r.name].sprintWins++
      if (r.position <= 3) dMap[r.name].sprintPodiums++
    }

    // ── Grand Prix pole — read from the dedicated pole field, never the
    // qualifying session array (which may be incomplete/placeholder, and
    // must never source Sprint Qualifying poles) ──
    if (w.pole) {
      ensureDriver(w.pole.name, w.pole.team, w.pole.team_colour)
      dMap[w.pole.name].poles++
    }
  }

  // Ties on points are resolved by countback on Grand Prix finishes — most
  // wins, then most 2nds, and so on — so every surface that reads this order
  // shows tied drivers/teams in championship order, not insertion order.
  const gpFinishes: Record<string, number[]> = {}
  for (const calR of completedRounds) {
    for (const r of (RACE_WEEKENDS[calR.round]?.race || [])) {
      ;(gpFinishes[r.name] ||= []).push(r.position)
      ;(gpFinishes[r.team] ||= []).push(r.position)
    }
  }
  const countback = (a: string, b: string) => {
    for (let p = 1; p <= 22; p++) {
      const diff = (gpFinishes[b] || []).filter(x => x === p).length - (gpFinishes[a] || []).filter(x => x === p).length
      if (diff) return diff
    }
    return 0
  }

  const drivers     = Object.values(dMap).sort((a, b) => b.points - a.points || countback(a.name, b.name))
  const constructors = Object.values(cMap).sort((a, b) => b.points - a.points || countback(a.team, b.team))

  const maxWins    = Math.max(...drivers.map(d => d.wins),    0)
  const maxPoles   = Math.max(...drivers.map(d => d.poles),   0)
  const maxPodiums = Math.max(...drivers.map(d => d.podiums), 0)

  return {
    drivers,
    constructors,
    mostWins:    drivers.filter(d => d.wins    === maxWins    && maxWins    > 0).map(d => d.name),
    mostPoles:   drivers.filter(d => d.poles   === maxPoles   && maxPoles   > 0).map(d => d.name),
    mostPodiums: drivers.filter(d => d.podiums === maxPodiums && maxPodiums > 0).map(d => d.name),
    driversLeader:      drivers[0]?.name  || '',
    constructorsLeader: constructors[0]?.team || '',
  }
}

// ── Pre-computed singleton ────────────────────────────────────────────────────
export const SEASON_STATS = calculateSeasonStats()

// Lookup maps for O(1) access by name
export const DRIVER_STATS_MAP: Record<string, DriverStats> = Object.fromEntries(
  SEASON_STATS.drivers.map(d => [d.name, d])
)
export const CON_STATS_MAP: Record<string, ConstructorStats> = Object.fromEntries(
  SEASON_STATS.constructors.map(c => [c.team, c])
)

// ── Build-time verification log ───────────────────────────────────────────────
if (typeof process !== 'undefined' && process.env.NODE_ENV !== 'test') {
  console.log('\n── seasonStats verification ──────────────────────────────')
  // Expected values after R22 Qatar. No post-race penalty changed the
  // classification, per the F1.com official result, PlanetF1, RacingNews365,
  // ScuderiaFans, Silverstone.co.uk and Motorsport Magazine. Driver totals
  // are unanimous across GPFans, Crash, RacingNews365, RaceFans and Grande
  // Premio. NOTE: SI and Yahoo show Leclerc on 258 — that is the same
  // pre-penalty Brazil (R20) lag documented at R20/R21, not a discrepancy
  // here; RaceFans' 256 matches our post-penalty calculation.
  // Every driver and constructor is asserted, not just the top of each
  // table, so a name-keying slip cannot pass unnoticed.
  const check = [
    { name: 'Kimi Antonelli',   expPts: 427, expWins: 10, expPodiums: 17, expPoles: 7 },
    { name: 'Max Verstappen',   expPts: 316, expWins: 4,  expPodiums: 13, expPoles: 3 },
    // Russell's P2 from pole and Hamilton's P6 split the three drivers who
    // arrived level-ish: P3/P4/P5 are now covered by just 8 points.
    { name: 'George Russell',   expPts: 282, expWins: 3,  expPodiums: 9,  expPoles: 6 },
    { name: 'Lewis Hamilton',   expPts: 275, expWins: 1,  expPodiums: 7,  expPoles: 1 },
    { name: 'Lando Norris',     expPts: 274, expWins: 3,  expPodiums: 7,  expPoles: 4 },
    { name: 'Charles Leclerc',  expPts: 256, expWins: 1,  expPodiums: 6,  expPoles: 0 },
    { name: 'Oscar Piastri',    expPts: 182, expWins: 0,  expPodiums: 4,  expPoles: 0 },
    { name: 'Isack Hadjar',     expPts: 126, expWins: 0,  expPodiums: 3,  expPoles: 0 },
    { name: 'Liam Lawson',      expPts: 91,  expWins: 0,  expPodiums: 0,  expPoles: 0 },
    { name: 'Pierre Gasly',     expPts: 52,  expWins: 0,  expPodiums: 0,  expPoles: 1 },
    { name: 'Arvid Lindblad',   expPts: 38,  expWins: 0,  expPodiums: 0,  expPoles: 0 },
    { name: 'Franco Colapinto', expPts: 35,  expWins: 0,  expPodiums: 0,  expPoles: 0 },
    { name: 'Oliver Bearman',   expPts: 23,  expWins: 0,  expPodiums: 0,  expPoles: 0 },
    // Bortoleto's P10 broke the Audi tie on 14 — he is now clear of
    // Hülkenberg, who finished P12 and did not score.
    { name: 'Gabriel Bortoleto',expPts: 15,  expWins: 0,  expPodiums: 0,  expPoles: 0 },
    { name: 'Nico Hülkenberg',  expPts: 14,  expWins: 0,  expPodiums: 0,  expPoles: 0 },
    { name: 'Carlos Sainz',     expPts: 11,  expWins: 0,  expPodiums: 0,  expPoles: 0 },
    // Still tied on 7 — Ocon has not raced since R18 but keeps his, and
    // Alonso retired again. Countback on best Grand Prix finish puts Ocon
    // ahead, unchanged from R21.
    { name: 'Esteban Ocon',     expPts: 7,   expWins: 0,  expPodiums: 0,  expPoles: 0 },
    { name: 'Fernando Alonso',  expPts: 7,   expWins: 0,  expPodiums: 0,  expPoles: 0 },
    { name: 'Alex Albon',       expPts: 5,   expWins: 0,  expPodiums: 0,  expPoles: 0 },
    // Tied on 1 — Tsunoda from R13, Hirakawa from his R19 debut. Neither
    // raced at R22, so the R21 countback stands: both have exactly one P10,
    // so it runs on to P11, where Tsunoda's R12 eleventh place puts him
    // ahead of Hirakawa, who has no second finish.
    { name: 'Yuki Tsunoda',     expPts: 1,   expWins: 0,  expPodiums: 0,  expPoles: 0 },
    { name: 'Ryo Hirakawa',     expPts: 1,   expWins: 0,  expPodiums: 0,  expPoles: 0 },
    // Four drivers on 0, separated by countback on best Grand Prix finish:
    // Stroll's P12 (R16) leads, then Bottas's P13 (R2), then Pérez's three
    // P14s. Camara is last of the 25 — his best finish in three starts is
    // P16, which he matched at Qatar, so he still loses to all three. Stroll
    // retired again at Qatar, his 15th unclassified finish of the season.
    { name: 'Lance Stroll',     expPts: 0,   expWins: 0,  expPodiums: 0,  expPoles: 0 },
    { name: 'Valtteri Bottas',  expPts: 0,   expWins: 0,  expPodiums: 0,  expPoles: 0 },
    { name: 'Sergio Pérez',     expPts: 0,   expWins: 0,  expPodiums: 0,  expPoles: 0 },
    { name: 'Rafael Camara',    expPts: 0,   expWins: 0,  expPodiums: 0,  expPoles: 0 },
  ]
  for (const { name, expPts, expWins, expPodiums, expPoles } of check) {
    const d = DRIVER_STATS_MAP[name]
    const pos = SEASON_STATS.drivers.findIndex(x => x.name === name) + 1
    const ok = d && d.points === expPts && d.wins === expWins && d.podiums === expPodiums && d.poles === expPoles
    console.log(`  ${ok ? '✓' : '✗'} P${pos} ${name}: ${d?.points ?? '?'}pts ${d?.wins ?? '?'}W ${d?.podiums ?? '?'}POD ${d?.poles ?? '?'}POL ${ok ? '' : `— expected ${expPts}pts ${expWins}W ${expPodiums}POD ${expPoles}POL`}`)
  }
  // 22 regular drivers + Tsunoda (R12) + Hirakawa (R19) + Camara (R20) = 25.
  const expDrivers = 25
  console.log(`  ${SEASON_STATS.drivers.length === expDrivers ? '✓' : '✗'} driver entries: ${SEASON_STATS.drivers.length} (expected ${expDrivers})`)

  // Expected championship order after R22, asserted explicitly so that a
  // countback regression on any of the three remaining points ties
  // (Ocon/Alonso on 7, Tsunoda/Hirakawa on 1, and the four drivers on 0)
  // fails the build log rather than silently reordering the standings table.
  // The `check` array above is kept in championship order so it doubles as
  // the expected order.
  const expOrder = check.map(c => c.name)
  const actOrder = SEASON_STATS.drivers.map(d => d.name)
  const orderOk = expOrder.length === actOrder.length && expOrder.every((n, i) => n === actOrder[i])
  console.log(`  ${orderOk ? '✓' : '✗'} championship order${orderOk ? '' : ` — expected ${expOrder.join(' > ')}, got ${actOrder.join(' > ')}`}`)

  // Constructor totals after R22. MERCEDES ARE 2026 CONSTRUCTORS' CHAMPIONS —
  // clinched at Interlagos (R20) — and their one-two at Qatar takes them to
  // 709. FERRARI HAVE SECURED P2 (verified Crash, GPFans): 531 with one round
  // left and Red Bull Racing/McLaren 75 behind. RED BULL RACING AND McLAREN
  // GO TO ABU DHABI TIED ON 456 — Red Bull is ahead only on countback, with
  // four wins to McLaren's three (verified Crash: "Red Bull only ahead by
  // virtue of taking an extra victory this season"), making the finale a
  // winner-takes-P3 decider. Racing Bulls 116 on Lawson's P9 and Audi 29 on
  // Bortoleto's P10.
  const conCheck: [string, number, number, number][] = [
    ['Mercedes',        709, 13, 26],
    ['Ferrari',         531, 2,  13],
    ['Red Bull Racing', 456, 4,  16],
    ['McLaren',         456, 3,  11],
    ['Racing Bulls',    116, 0,  0],
    ['Alpine',          87,  0,  0],
    ['Haas',            31,  0,  0],
    ['Audi',            29,  0,  0],
    ['Williams',        16,  0,  0],
    ['Aston Martin',    7,   0,  0],
    ['Cadillac',        0,   0,  0],
  ]
  for (const [team, expPts, expWins, expPodiums] of conCheck) {
    const c = CON_STATS_MAP[team]
    const pos = SEASON_STATS.constructors.findIndex(x => x.team === team) + 1
    const ok = c && c.points === expPts && c.wins === expWins && c.podiums === expPodiums
    console.log(`  ${ok ? '✓' : '✗'} P${pos} ${team}: ${c?.points ?? '?'}pts ${c?.wins ?? '?'}W ${c?.podiums ?? '?'}POD ${ok ? '' : `— expected ${expPts}pts ${expWins}W ${expPodiums}POD`}`)
  }

  // The Red Bull Racing / McLaren tie on 456 is the headline going into the
  // finale, so assert the tie itself and the countback that orders it rather
  // than trusting the per-team rows above to catch a regression.
  const rb = CON_STATS_MAP['Red Bull Racing']
  const mcl = CON_STATS_MAP['McLaren']
  const rbPos = SEASON_STATS.constructors.findIndex(x => x.team === 'Red Bull Racing') + 1
  const mclPos = SEASON_STATS.constructors.findIndex(x => x.team === 'McLaren') + 1
  const tieOk = rb && mcl && rb.points === mcl.points && rb.wins > mcl.wins && rbPos === 3 && mclPos === 4
  console.log(`  ${tieOk ? '✓' : '✗'} P3/P4 tie: Red Bull Racing ${rb?.points ?? '?'} (${rb?.wins ?? '?'}W) = McLaren ${mcl?.points ?? '?'} (${mcl?.wins ?? '?'}W), Red Bull ahead on countback${tieOk ? '' : ' — expected equal points with Red Bull on more wins at P3'}`)

  // Season totals — 22 rounds run, still 6 different race winners (Antonelli
  // was already one of them, so his tenth win does not add to the count).
  const totals: [string, number, number][] = [
    ['wins',    SEASON_STATS.drivers.reduce((a, d) => a + d.wins, 0),    22],
    ['poles',   SEASON_STATS.drivers.reduce((a, d) => a + d.poles, 0),   22],
    ['podiums', SEASON_STATS.drivers.reduce((a, d) => a + d.podiums, 0), 66],
  ]
  for (const [label, actual, exp] of totals) {
    console.log(`  ${actual === exp ? '✓' : '✗'} total ${label}: ${actual} (expected ${exp})`)
  }
  const winners = new Set(SEASON_STATS.drivers.filter(d => d.wins > 0).map(d => d.name))
  console.log(`  ${winners.size === 6 ? '✓' : '✗'} different winners: ${winners.size} (expected 6)`)
  console.log('──────────────────────────────────────────────────────────\n')
}
