import type { Metadata } from 'next'
import { Flag27 } from '@/components/frame2027/icons'
import { dayOf } from '@/components/fh27/dates'
import SeasonSelect from '@/components/standings2027/SeasonSelect'
import Standings2027, { type StripRound } from '@/components/standings2027/Standings2027'
import type { RoundColumn } from '@/components/fh27/StandingsTable'
import {
  CALENDAR, getPastSeason, getRound, nextOrFinalRound, pastRaceResult, raceResult2027, seasonStandings,
  type PastSeasonYear, type RaceResultSet, type StandingRow,
} from '@/lib/season2027'

// The 2027 view names the next race, so the page is rebuilt hourly.
export const revalidate = 3600

export const metadata: Metadata = {
  title: 'F1 Championship Standings 2027 — Drivers & Constructors | Formula Hub',
  description: 'F1 driver and constructor championship standings for the 2027 Formula 1 season, with every round from 2023 to 2026. Points, wins, podiums and full race results.',
  alternates: { canonical: 'https://formulahub.live/standings' },
  openGraph: {
    title: 'F1 Championship Standings 2027 — Drivers & Constructors',
    description: 'F1 driver and constructor championship standings for the 2027 Formula 1 season, with every round from 2023 to 2026.',
    url: 'https://formulahub.live/standings',
    siteName: 'Formula Hub',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@F_FantasyHub',
    creator: '@F_FantasyHub',
    description: 'F1 driver and constructor championship standings for the 2027 Formula 1 season, with every round from 2023 to 2026.',
  },
}

const SEASONS = [2027, 2026, 2025, 2024, 2023]

/** "12 Mar", the short date the calendar strip shows for a 2027 round. */
function stripDate(start: string): string {
  return dayOf(start, 0)
    .toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })
    .replace('Sept', 'Sep')
}

/** One of the five cards across the top of a finished season. */
function Highlight({ label, row, value }: { label: string; row: StandingRow; value: string }) {
  return (
    <div style={{ '--tc': row.color } as React.CSSProperties}>
      <span>{label}</span>
      <h3><Flag27 code={row.flag} height={18} />{row.name}</h3>
      <b className="num">{value}</b>
      <i className="u" />
    </div>
  )
}

export default function StandingsPage({
  searchParams,
}: {
  searchParams?: { season?: string }
}) {
  const asked = Number(searchParams?.season)
  const season = SEASONS.includes(asked) ? asked : 2027
  const past = season !== 2027

  const standings = seasonStandings(season)
  const next = nextOrFinalRound()

  // The round columns, and the calendar strip under the table.
  let columns: RoundColumn[]
  let strip: StripRound[]
  const results: Record<string, { r: RaceResultSet; s: RaceResultSet | null }> = {}

  if (past) {
    const year = season as PastSeasonYear
    const data = getPastSeason(year)
    columns = data.rounds.map(r => ({ round: r.round, full: r.full, flag: r.flag, code: r.code }))
    strip = data.rounds.map(r => ({
      round: r.round, full: r.full, flag: r.flag, badge: r.win, date: r.date, sprint: r.sprint,
    }))
    for (const r of data.rounds) {
      const race = pastRaceResult(year, r.round, 'r')
      if (race) results[String(r.round)] = { r: race, s: pastRaceResult(year, r.round, 's') }
    }
  } else {
    columns = CALENDAR.map(c => ({ round: c.round, full: c.full, flag: c.flag, code: c.code }))
    strip = CALENDAR.map(c => ({
      round: c.round, full: c.full, flag: c.flag, badge: c.code,
      date: stripDate(c.start), sprint: c.sprint,
    }))
    for (const c of CALENDAR) {
      const race = raceResult2027(c.round, 'r')
      if (race) results[String(c.round)] = { r: race, s: raceResult2027(c.round, 's') }
    }
  }
  // Races with a result, and the round whose Sprint is in but whose race is not.
  const complete = Object.keys(results).length
  const lastScored = standings.rounds[standings.rounds.length - 1]
  const sprintOnly = past || !lastScored || results[String(lastScored)] ? null : getRound(lastScored)

  // The cards across the top. A finished season names its champions and record
  // holders; 2027 shows how far the season has got and who holds the titles.
  const most = (key: 'wins' | 'poles' | 'podiums') =>
    standings.drivers.slice().sort((a, b) => b[key] - a[key])[0]
  const winners = standings.drivers.filter(d => d.wins).sort((a, b) => b.wins - a.wins)
  // The reigning champions, shown on the 2027 view only.
  const last2026 = past ? null : seasonStandings(2026)

  const firstRace = dayOf(CALENDAR[0].start, 2)
    .toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' })
  const seasonOpens = `${CALENDAR[0].name} on ${dayOf(CALENDAR[0].start, 0)
    .toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' })}`

  return (
    <main>
      <div className="w phd">
        <div className="row1">
          <div>
            <h1>Championship Standings</h1>
            <p className="st">
              {past
                ? `Final ${season} standings after all ${strip.length} rounds.`
                : sprintOnly
                  ? `After the Sprint at the ${sprintOnly.full}.`
                  : complete > 0
                  ? `After round ${complete} of 24.`
                  : `The 2027 season starts in ${seasonOpens}. Everyone begins on zero.`}
            </p>
          </div>
          <SeasonSelect season={season} seasons={SEASONS} />
        </div>
      </div>

      <div className="w">
        {past ? (
          <>
            <div className="ovr">
              <Highlight label="Drivers&rsquo; champion" row={standings.drivers[0]} value={`${standings.drivers[0].points} points`} />
              <Highlight label="Constructors&rsquo; champion" row={standings.constructors[0]} value={`${standings.constructors[0].points} points`} />
              <Highlight label="Most wins" row={most('wins')} value={`${most('wins').wins} wins`} />
              <Highlight label="Most poles" row={most('poles')} value={`${most('poles').poles} poles`} />
              <Highlight label="Most podiums" row={most('podiums')} value={`${most('podiums').podiums} podiums`} />
            </div>
            <div className="wins">
              <b>{winners.length} different winners</b>
              {winners.map(w => (
                <span key={w.name}>
                  <Flag27 code={w.flag} height={14} />{w.name} <b className="num">{w.wins}</b>
                </span>
              ))}
            </div>
          </>
        ) : last2026 ? (
          <div className="ovr o3">
            <div style={{ '--tc': 'var(--red)' } as React.CSSProperties}>
              <span>Races completed</span>
              <h3>{complete} of 24</h3>
              <b className="num">{complete > 0 ? `Next: ${next.full}` : `First race ${firstRace}`}</b>
              <i className="u" />
            </div>
            <Highlight
              label="Reigning drivers&rsquo; champion"
              row={last2026.drivers[0]}
              value={`${last2026.drivers[0].points} points in 2026`}
            />
            <Highlight
              label="Reigning constructors&rsquo; champion"
              row={last2026.constructors[0]}
              value={`${last2026.constructors[0].points} points in 2026`}
            />
          </div>
        ) : null}
      </div>

      <Standings2027
        season={season}
        columns={columns}
        drivers={standings.drivers}
        constructors={standings.constructors}
        strip={strip}
        results={results}
        nextRound={next.round}
        sprintCount={CALENDAR.filter(c => c.sprint).length}
      />
    </main>
  )
}
