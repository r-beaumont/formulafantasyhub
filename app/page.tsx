import type { Metadata } from 'next'
import Link from 'next/link'
import LeadStory from '@/components/home2027/LeadStory'
import RaceRail from '@/components/home2027/RaceRail'
import HomeStandings from '@/components/home2027/HomeStandings'
import CalendarGrid from '@/components/home2027/CalendarGrid'
import LatestNews from '@/components/home2027/LatestNews'
import LatestVideos from '@/components/home2027/LatestVideos'
import Directory from '@/components/home2027/Directory'
import Formula1List from '@/components/fh27/Formula1List'
import { dateRange, shortRange } from '@/components/fh27/dates'
import { articleViews } from '@/lib/articles2027'
import { FORMULA1_ARTICLES } from '@/lib/formula1Articles'
import {
  CALENDAR, getCircuit, getPastSeason, homeStandings, latestRace, nextOrFinalRound,
} from '@/lib/season2027'

// Rebuild hourly so nextOrFinalRound() below never serves a round that has
// gone stale between deploys.
export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Formula Hub — F1 Race Data, Standings & Fantasy Strategy 2027',
  description: 'Live F1 race results, championship standings, session times and fantasy strategy from Rob Beaumont — official F1 Fantasy columnist for formula1.com.',
  alternates: { canonical: 'https://formulahub.live' },
  openGraph: {
    title: 'Formula Hub — F1 Race Data, Standings & Fantasy Strategy 2027',
    description: 'Live F1 race results, championship standings, session times and fantasy strategy from Rob Beaumont — official F1 Fantasy columnist for formula1.com.',
    url: 'https://formulahub.live',
    siteName: 'Formula Hub',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@F_FantasyHub',
    creator: '@F_FantasyHub',
    title: 'Formula Hub — F1 Race Data, Standings & Fantasy Strategy 2027',
    description: 'Live F1 race results, championship standings, session times and fantasy strategy from Rob Beaumont — official F1 Fantasy columnist for formula1.com.',
  },
}

export default function Home() {
  const serverNow = Date.now()
  const race = nextOrFinalRound(serverNow)
  const circuit = getCircuit(race.round)
  const standings = homeStandings()
  const stories = articleViews()
  const latest = latestRace()
  const lead = stories[0]

  // The two newest race reviews below the lead, each with its circuit outline.
  const under = stories
    .filter(a => a !== lead && a.kick === 'What We Learned' && a.map)
    .slice(0, 2)

  const winner = circuit?.lastWinner
  const facts: [string, string, string?][] = [
    ['First Grand Prix', circuit ? String(circuit.firstGP) : 'To be added'],
    ['Circuit length', circuit?.circuitLength ?? 'To be added'],
    ['Last winner here', winner?.name ?? 'To be added', winner ? String(winner.year) : undefined],
    [
      'Most wins here',
      circuit?.mostWinsDriver || winner?.name || 'To be added',
      circuit?.mostWinsDriverCount ? `${circuit.mostWinsDriverCount} wins` : undefined,
    ],
  ]

  const columns = standings.rounds.map(round => {
    const r = standings.season === 2027
      ? CALENDAR.find(c => c.round === round)
      : getPastSeason(2026).rounds.find(c => c.round === round)
    return {
      round,
      full: r?.full ?? `Round ${round}`,
      flag: r?.flag ?? 'xx',
      code: r?.code ?? String(round),
    }
  })

  return (
    <main>
      <div className="w top">
        <LeadStory lead={lead} under={under} podium={{ race: latest.name, places: latest.podium }} />
        <RaceRail
          round={race}
          dates={dateRange(race.start)}
          facts={facts}
          serverNow={serverNow}
        />
      </div>

      <HomeStandings
        season={standings.season}
        columns={columns}
        drivers={standings.drivers}
        constructors={standings.constructors}
      />

      <CalendarGrid
        rounds={CALENDAR.map(c => ({
          round: c.round,
          full: c.full,
          circuit: c.circuit,
          flag: c.flag,
          dates: shortRange(c.start),
          sprint: c.sprint,
          map: c.map,
        }))}
        nextRound={race.round}
        sprintCount={CALENDAR.filter(c => c.sprint).length}
      />

      <section className="w mv" id="mv">
        <LatestNews articles={stories.slice(0, 4)} />
        <LatestVideos />
      </section>

      <section className="w f1c">
        <div className="sh">
          <div>
            <h2>Rob on Formula1.com</h2>
            <p>Official F1 Fantasy Strategist columns, published by Formula 1.</p>
          </div>
          <Link className="more" href="/news#formula1">View all {FORMULA1_ARTICLES.length}</Link>
        </div>
        <Formula1List articles={FORMULA1_ARTICLES.slice(0, 3)} />
      </section>

      <Directory />
    </main>
  )
}
