import { SEASON_CALENDAR, RACE_FULL_NAMES } from '@/lib/races'
import type { Race } from '@/lib/races'

// The championship year SEASON_CALENDAR describes.
export const CURRENT_SEASON = 2026

// The only place race names are formatted for display. Never build a race
// name by hand (no `${name} Grand Prix`, no " GP") — call these instead.
//
// - raceFullName:     "Bahrain Grand Prix" — all page content, headings, cards, tables
// - raceShortName:    "Bahrain" — only the ticker, nav race badge and Race Hub round chips
// - raceCircuitLabel: "Sepang International Circuit, Malaysia" — the venue, never the race name

function calendarEntry(round: number) {
  return SEASON_CALENDAR.find(r => r.round === round)
}

export function raceShortName(round: number): string {
  return calendarEntry(round)?.name ?? ''
}

export function raceFullName(round: number): string {
  const short = raceShortName(round)
  return RACE_FULL_NAMES[short] ?? short
}

export function raceCircuitLabel(round: number): string {
  const cal = calendarEntry(round)
  return cal ? `${cal.circuit}, ${cal.country}` : ''
}

// ─── Naming a Race object rather than a 2026 round number ────────────────────
//
// The three functions above resolve a round against SEASON_CALENDAR, which
// holds the 2026 championship only. Round numbers repeat every season, so
// once the site points at the 2027 opener a bare `raceShortName(1)` returns
// "Australia" — the 2026 round 1 — instead of "Bahrain". Any component that
// already holds a Race object (everything fed by useCurrentRace) should name
// it through these instead of re-deriving from its round.
//
// A Race carries its official name in `name`/`shortName`, populated from
// RACE_FULL_NAMES in lib/races.ts, so this is still the same single source —
// it just reads the stored value rather than looking it up again. Races
// inside the current season keep going through the calendar lookup so that
// nothing changes for them.

export function isCurrentSeason(race: Pick<Race, 'season'>): boolean {
  return (race.season ?? CURRENT_SEASON) === CURRENT_SEASON
}

export function raceShortNameFor(race: Race): string {
  return isCurrentSeason(race) ? raceShortName(race.round) : race.shortName
}

export function raceFullNameFor(race: Race): string {
  return isCurrentSeason(race) ? raceFullName(race.round) : race.name
}

export function raceCircuitLabelFor(race: Race): string {
  return isCurrentSeason(race) ? raceCircuitLabel(race.round) : `${race.circuit}, ${race.country}`
}
