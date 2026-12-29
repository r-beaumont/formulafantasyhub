import type { Metadata } from 'next'
import Fantasy2027 from '@/components/fantasy2027/Fantasy2027'
import type { CircuitTableRow } from '@/components/fantasy2027/CircuitTable'
import type { DriverLook } from '@/components/fantasy2027/DriverHistory'
import {
  driverHistory, fantasy2027, getGrid, getInsights, getPastSeason,
  historyCircuits, historyDrivers, teamColours,
} from '@/lib/season2027'

export const metadata: Metadata = {
  title: 'F1 Fantasy Strategy 2027 — Chip Overview, Scoring & Insights | Formula Hub',
  description: 'F1 Fantasy strategy for the 2027 season from Rob Beaumont, official F1 Fantasy columnist for formula1.com. How to play, the six chips, and circuit data on overtakes, DNFs and driver history.',
  alternates: { canonical: 'https://formulahub.live/f1-fantasy' },
  openGraph: {
    title: 'F1 Fantasy Strategy 2027 — Chip Overview, Scoring & Insights',
    description: 'F1 Fantasy strategy for the 2027 season. How to play, the six chips, and circuit data on overtakes, DNFs and driver history.',
    url: 'https://formulahub.live/f1-fantasy',
    siteName: 'Formula Hub',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@F_FantasyHub',
    creator: '@F_FantasyHub',
    description: 'F1 Fantasy strategy for the 2027 season. How to play, the six chips, and circuit data on overtakes, DNFs and driver history.',
  },
}

/** The driver the Insights tab opens on, as the design fixes it. */
const FIRST_DRIVER = 'Kimi Antonelli'

export default function F1FantasyPage() {
  const { chips, scoringTables, scoringNotes } = fantasy2027()
  const insights = getInsights()
  const difficulty = insights.overtakingDifficulty as Record<string, string>
  const rain = insights.rainRisk as Record<string, string>

  const overtakes: CircuitTableRow[] = insights.overtakes.map(r => ({
    ...r, level: difficulty[r.circuit] ?? null,
  }))
  const dnfs: CircuitTableRow[] = insights.dnfs.map(r => ({
    ...r, level: rain[r.circuit] ?? null,
  }))

  // The flag and team colour behind each driver's name. Drivers who are no
  // longer on the grid keep their flag and colour from 2026.
  const grid = getGrid()
  const past = getPastSeason(2026).d
  const drivers = historyDrivers()
  const looks: Record<string, DriverLook> = {}
  for (const name of drivers) {
    const g = grid.find(d => d.name === name)
    const p = past.find(d => d.name === name)
    looks[name] = { flag: p?.flag ?? g?.flag ?? '', color: g?.color ?? p?.color ?? 'var(--red)' }
  }

  const first = drivers.includes(FIRST_DRIVER) ? FIRST_DRIVER : drivers[0]

  return (
    <main>
      <Fantasy2027
        chips={chips}
        tables={scoringTables}
        notes={scoringNotes}
        overtakes={overtakes}
        dnfs={dnfs}
        circuits={historyCircuits()}
        drivers={drivers}
        looks={looks}
        teamColours={teamColours()}
        initialDriver={first}
        initialHistory={driverHistory(first) ?? []}
      />
    </main>
  )
}
