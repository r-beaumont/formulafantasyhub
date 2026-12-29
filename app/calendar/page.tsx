import type { Metadata } from 'next'
import Calendar2027, { type CalendarRound27 } from '@/components/calendar2027/Calendar2027'
import { dayOf, plannedSessions, shortRange } from '@/components/fh27/dates'
import { CALENDAR, getCircuit, getResults2027, nextOrFinalRound } from '@/lib/season2027'

// The page highlights the next race, so it is rebuilt hourly rather than
// serving the round that happened to be next at deploy time.
export const revalidate = 3600

export const metadata: Metadata = {
  title: '2027 F1 Racing Calendar — Session Times & Schedule',
  description: 'Full 2027 Formula 1 race calendar with session times, sprint weekends, and circuit information. All 24 rounds of the 2027 F1 season.',
  alternates: { canonical: 'https://formulahub.live/calendar' },
  openGraph: {
    title: '2027 F1 Racing Calendar — Session Times & Schedule',
    description: 'Full 2027 Formula 1 race calendar with session times, sprint weekends, and circuit information. All 24 rounds of the 2027 F1 season.',
    url: 'https://formulahub.live/calendar',
    siteName: 'Formula Hub',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@F_FantasyHub',
    creator: '@F_FantasyHub',
    description: 'Full 2027 Formula 1 race calendar with session times, sprint weekends, and circuit information. All 24 rounds of the 2027 F1 season.',
  },
}

/** The month the race Sunday falls in, which is how the design groups rounds. */
function raceMonth(start: string): string {
  return dayOf(start, 2).toLocaleDateString('en-GB', { month: 'long', timeZone: 'UTC' })
}

/** "Thu 18 Nov", the day at the circuit, to sit beside the track time. */
function trackDay(iso: string, timeZone: string): string {
  return new Date(iso)
    .toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone })
    .replace(',', '')
    .replace('Sept', 'Sep')
}

/** The winner of a finished 2027 round, by surname, or null before the result. */
function winnerOf(round: number, results: ReturnType<typeof getResults2027>): string | null {
  const p1 = results[String(round)]?.race?.find(r => r.position === 1)
  return p1 ? p1.driver.split(' ').slice(-1)[0] : null
}

export default function CalendarPage() {
  const results = getResults2027()
  const next = nextOrFinalRound()

  const rounds: CalendarRound27[] = CALENDAR.map(c => {
    const circuit = getCircuit(c.round)
    return {
      round: c.round,
      full: c.full,
      circuit: c.circuit,
      country: c.country,
      flag: c.flag,
      dates: shortRange(c.start),
      month: raceMonth(c.start),
      sprint: c.sprint,
      tz: c.tz,
      map: c.map,
      sessions: plannedSessions(c).map(s => ({
        name: s.name, day: s.start ? trackDay(s.start, c.tz) : s.day, start: s.start, lock: s.lock,
      })),
      lastWinner: circuit?.lastWinner
        ? { name: circuit.lastWinner.name, year: circuit.lastWinner.year }
        : null,
      firstGP: circuit?.firstGP ?? null,
      circuitLength: circuit?.circuitLength ?? null,
      winner: winnerOf(c.round, results),
    }
  })

  // "Bahrain on 12 March", for the empty state under the Completed filter.
  const first = CALENDAR[0]
  const seasonStart = `${first.name} on ${dayOf(first.start, 0).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' })}`

  return (
    <main>
      <Calendar2027 rounds={rounds} nextRound={next.round} seasonStart={seasonStart} />
    </main>
  )
}
