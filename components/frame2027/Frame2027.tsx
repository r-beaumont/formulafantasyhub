/**
 * The shared page frame of the 2027 design: header, nav, ticker and footer.
 *
 * It runs on the server, reads only what the frame shows out of `data/2027`
 * and hands the browser a handful of strings. Everything inside `.fh27` picks
 * up `app/site-2027.css`; nothing outside it is touched.
 */
import { articles } from '@/lib/articles'
import { homeStandings, latestRace, nextOrFinalRound } from '@/lib/season2027'
import SiteHeader, { type TickerItem } from './SiteHeader'
import SiteFooter from './SiteFooter'

/** The Friday of a race weekend, and the Sunday two days later. */
function weekend(start: string): [Date, Date] {
  const friday = Date.parse(start + 'T12:00:00Z')
  return [new Date(friday), new Date(friday + 2 * 86_400_000)]
}

/** "12\u201314 Mar", the short form the ticker uses. */
function shortRange(start: string): string {
  const [a, b] = weekend(start)
  const mon = (d: Date) =>
    d.toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' }).replace('Sept', 'Sep')
  return a.getUTCMonth() === b.getUTCMonth()
    ? `${a.getUTCDate()}\u2013${b.getUTCDate()} ${mon(b)}`
    : `${a.getUTCDate()} ${mon(a)}\u2013${b.getUTCDate()} ${mon(b)}`
}

/** "12 to 14 March 2027", in the design's long form. */
function dateRange(start: string): string {
  const [a, b] = weekend(start)
  const f = (d: Date, o: Intl.DateTimeFormatOptions) =>
    d.toLocaleDateString('en-GB', { ...o, timeZone: 'UTC' })
  return a.getUTCMonth() === b.getUTCMonth()
    ? `${a.getUTCDate()} to ${f(b, { day: 'numeric', month: 'long', year: 'numeric' })}`
    : `${f(a, { day: 'numeric', month: 'long' })} to ${f(b, { day: 'numeric', month: 'long', year: 'numeric' })}`
}

export default function Frame2027({ children }: { children: React.ReactNode }) {
  const race = nextOrFinalRound()
  const dates = dateRange(race.start)
  const standings = homeStandings()
  const last = latestRace()
  const latest = articles[0]

  const leader = standings.drivers[0]
  const runnerUp = standings.drivers[1]
  const topTeam = standings.constructors[0]
  // Before the first 2027 round the standings are the finished 2026 season, so
  // the ticker names the champions. Once a 2027 round is scored it switches on
  // its own to the current leaders.
  const inSeason = standings.season === 2027

  const ticker: TickerItem[] = [
    { label: `Round ${race.round}`, value: race.name, flag: race.flag, detail: shortRange(race.start) },
    {
      label: inSeason ? 'Leader' : '2026 champion',
      value: leader.name,
      flag: leader.flag || undefined,
      detail: runnerUp
        ? `${leader.points} pts (+${leader.points - runnerUp.points})`
        : `${leader.points} pts`,
    },
    {
      label: inSeason ? 'Constructors' : '2026 constructors\u2019 champion',
      value: topTeam.name,
      flag: topTeam.flag || undefined,
      detail: `${topTeam.points} pts`,
    },
    {
      label: last.season === 2027 ? 'Last race' : 'Last race of 2026',
      value: last.name,
      flag: last.flag,
      detail: `${last.podium[0].name} wins`,
    },
    { label: 'Latest', value: latest.title },
  ]

  return (
    <div className="fh27">
      <SiteHeader
        nextRace={{
          round: race.round,
          full: race.full,
          flag: race.flag,
          dates: dates.replace(` ${new Date(race.start + 'T12:00:00Z').getUTCFullYear()}`, ''),
          datesLong: dates,
        }}
        ticker={ticker}
      />
      {children}
      <SiteFooter />
    </div>
  )
}
