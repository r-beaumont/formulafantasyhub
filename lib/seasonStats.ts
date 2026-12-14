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
  // FINAL 2026 standings — all 23 rounds complete after R23 Abu Dhabi.
  // Verified unanimously across GPFans, Crash, Grande Premio, RaceTracks,
  // F1LivePulse and SI for the drivers, and Grande Premio, F1LivePulse,
  // RaceTracks, Crash and GPFans for the constructors.
  //
  // POST-PENALTY FIGURES. Norris's 5-second Abu Dhabi penalty dropped him
  // P4 to P5, moving two points from McLaren to Red Bull Racing. Some
  // outlets still publish Mercedes on 734 and Russell on 10 Abu Dhabi points
  // — that is the pre-penalty classification, the same lag documented at
  // R19/R20/R21. Grande Premio confirms Mercedes finished "191 more than
  // Ferrari", and 736 − 545 = 191.
  //
  // Every driver and constructor is asserted, not just the top of each
  // table, so a name-keying slip cannot pass unnoticed.
  const check = [
    { name: 'Kimi Antonelli',   expPts: 442, expWins: 10, expPodiums: 18, expPoles: 7 },
    { name: 'Max Verstappen',   expPts: 341, expWins: 5,  expPodiums: 14, expPoles: 3 },
    { name: 'George Russell',   expPts: 294, expWins: 3,  expPodiums: 9,  expPoles: 6 },
    // Norris takes P4 by a single point over Hamilton — the margin the Abu
    // Dhabi penalty did NOT erase, because it cost him two points and he led
    // Hamilton by three going in.
    { name: 'Lando Norris',     expPts: 284, expWins: 3,  expPodiums: 7,  expPoles: 4 },
    { name: 'Lewis Hamilton',   expPts: 283, expWins: 1,  expPodiums: 7,  expPoles: 1 },
    { name: 'Charles Leclerc',  expPts: 262, expWins: 1,  expPodiums: 6,  expPoles: 0 },
    { name: 'Oscar Piastri',    expPts: 200, expWins: 0,  expPodiums: 5,  expPoles: 0 },
    // Hadjar's first career pole came at the finale; he dropped to P8.
    { name: 'Isack Hadjar',     expPts: 130, expWins: 0,  expPodiums: 3,  expPoles: 1 },
    { name: 'Liam Lawson',      expPts: 91,  expWins: 0,  expPodiums: 0,  expPoles: 0 },
    { name: 'Pierre Gasly',     expPts: 54,  expWins: 0,  expPodiums: 0,  expPoles: 1 },
    { name: 'Arvid Lindblad',   expPts: 38,  expWins: 0,  expPodiums: 0,  expPoles: 0 },
    { name: 'Franco Colapinto', expPts: 35,  expWins: 0,  expPodiums: 0,  expPoles: 0 },
    { name: 'Oliver Bearman',   expPts: 24,  expWins: 0,  expPodiums: 0,  expPoles: 0 },
    { name: 'Gabriel Bortoleto',expPts: 15,  expWins: 0,  expPodiums: 0,  expPoles: 0 },
    { name: 'Nico Hülkenberg',  expPts: 14,  expWins: 0,  expPodiums: 0,  expPoles: 0 },
    { name: 'Carlos Sainz',     expPts: 11,  expWins: 0,  expPodiums: 0,  expPoles: 0 },
    // Final tie on 7. Ocon last raced at R18 but keeps his points; countback
    // on best Grand Prix finish puts him ahead of Alonso, unchanged all year.
    { name: 'Esteban Ocon',     expPts: 7,   expWins: 0,  expPodiums: 0,  expPoles: 0 },
    { name: 'Fernando Alonso',  expPts: 7,   expWins: 0,  expPodiums: 0,  expPoles: 0 },
    { name: 'Alex Albon',       expPts: 5,   expWins: 0,  expPodiums: 0,  expPoles: 0 },
    // Final tie on 1 — Tsunoda from R12/R14, Hirakawa from his R19 debut.
    // Both have exactly one P10, so the countback runs on to P11, where
    // Tsunoda's R12 eleventh place puts him ahead.
    { name: 'Yuki Tsunoda',     expPts: 1,   expWins: 0,  expPodiums: 0,  expPoles: 0 },
    { name: 'Ryo Hirakawa',     expPts: 1,   expWins: 0,  expPodiums: 0,  expPoles: 0 },
    // Four drivers end the season on 0, separated by countback on best Grand
    // Prix finish: Stroll's P12 (R16) leads, then Bottas's P13 (R2), then
    // Pérez's three P14s, then Camara, whose best in five starts is the P15
    // he took at Abu Dhabi. NOTE: a hand-written final table may list Camara
    // 22nd of the four; the countback above is what every surface renders,
    // and P12 beats P15, so Stroll is correctly ahead. Do not "fix" this by
    // reordering _driverMeta — championship order is owned here.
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

  // Final championship order, asserted explicitly so a countback regression
  // on any of the three points ties (Ocon/Alonso on 7, Tsunoda/Hirakawa on 1,
  // and the four on 0) fails the build log rather than silently reordering
  // the standings table. The `check` array above is kept in championship
  // order so it doubles as the expected order.
  const expOrder = check.map(c => c.name)
  const actOrder = SEASON_STATS.drivers.map(d => d.name)
  const orderOk = expOrder.length === actOrder.length && expOrder.every((n, i) => n === actOrder[i])
  console.log(`  ${orderOk ? '✓' : '✗'} championship order${orderOk ? '' : ` — expected ${expOrder.join(' > ')}, got ${actOrder.join(' > ')}`}`)

  // FINAL constructor totals. MERCEDES ARE 2026 CONSTRUCTORS' CHAMPIONS —
  // clinched at Interlagos (R20) — finishing on 736, 191 clear of Ferrari.
  // RED BULL RACING TOOK P3 BY ONE POINT, 485 to McLaren's 484, decided by
  // Norris's 5-second Abu Dhabi penalty: it dropped him behind Russell, so
  // McLaren scored 28 at the finale instead of 30 and Red Bull Racing 29
  // instead of 27. McLaren filed a notice of intention to appeal, which if
  // upheld would reverse P3/P4 — these figures are the FIA-certified result
  // as it stands.
  const conCheck: [string, number, number, number][] = [
    ['Mercedes',        736, 13, 27],
    ['Ferrari',         545, 2,  13],
    ['Red Bull Racing', 485, 5,  17],
    ['McLaren',         484, 3,  12],
    ['Racing Bulls',    116, 0,  0],
    ['Alpine',          89,  0,  0],
    ['Haas',            32,  0,  0],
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

  // The one-point P3/P4 split is the headline of the finale, so assert the
  // margin itself rather than trusting the two rows above to catch a drift.
  const rb = CON_STATS_MAP['Red Bull Racing']
  const mcl = CON_STATS_MAP['McLaren']
  const rbPos = SEASON_STATS.constructors.findIndex(x => x.team === 'Red Bull Racing') + 1
  const mclPos = SEASON_STATS.constructors.findIndex(x => x.team === 'McLaren') + 1
  const splitOk = rb && mcl && rb.points === 485 && mcl.points === 484 && rbPos === 3 && mclPos === 4
  console.log(`  ${splitOk ? '✓' : '✗'} P3/P4 split: Red Bull Racing ${rb?.points ?? '?'} beats McLaren ${mcl?.points ?? '?'} by ${(rb?.points ?? 0) - (mcl?.points ?? 0)}${splitOk ? '' : ' — expected 485 at P3 and 484 at P4'}`)

  // Season totals — all 23 rounds run. Six different race winners: Antonelli,
  // Verstappen, Russell, Norris, Hamilton and Leclerc.
  const totals: [string, number, number][] = [
    ['wins',    SEASON_STATS.drivers.reduce((a, d) => a + d.wins, 0),    23],
    ['poles',   SEASON_STATS.drivers.reduce((a, d) => a + d.poles, 0),   23],
    ['podiums', SEASON_STATS.drivers.reduce((a, d) => a + d.podiums, 0), 69],
  ]
  for (const [label, actual, exp] of totals) {
    console.log(`  ${actual === exp ? '✓' : '✗'} total ${label}: ${actual} (expected ${exp})`)
  }
  const winners = new Set(SEASON_STATS.drivers.filter(d => d.wins > 0).map(d => d.name))
  console.log(`  ${winners.size === 6 ? '✓' : '✗'} different winners: ${winners.size} (expected 6)`)

  console.log('──────────────────────────────────────────────────────────\n')
}
