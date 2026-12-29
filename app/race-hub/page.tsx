import type { Metadata } from 'next'
import RaceHub from '@/components/racehub2027/RaceHub'
import { readRound, readTab } from '@/components/racehub2027/query'
import { hubData } from '@/lib/racehub2027'

export const metadata: Metadata = {
  title: 'F1 Race Hub 2027 — Session Times, Circuit Info & Pitwall | Formula Hub',
  description: 'Circuit information, session times, weather and set-up, tyre and strategy data for every round of the 2027 Formula 1 season.',
  alternates: { canonical: 'https://formulahub.live/race-hub' },
  openGraph: {
    title: 'F1 Race Hub 2027 — Session Times, Circuit Info & Pitwall',
    description: 'Circuit information, session times, weather and set-up, tyre and strategy data for every round of the 2027 Formula 1 season.',
    url: 'https://formulahub.live/race-hub',
    siteName: 'Formula Hub',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@F_FantasyHub',
    creator: '@F_FantasyHub',
    description: 'Circuit information, session times, weather and set-up, tyre and strategy data for every round of the 2027 Formula 1 season.',
  },
}

/**
 * The Race Hub reads `?round=` and `?tab=` on the server, so a link from Home
 * or Calendar opens on the right circuit and tab with nothing to correct once
 * the page loads. Everything the four tabs show travels with it.
 */
export default function RaceHubPage({
  searchParams,
}: {
  searchParams: { round?: string; tab?: string }
}) {
  const serverNow = Date.now()
  const data = hubData(serverNow)
  return (
    <RaceHub
      data={data}
      initialRound={readRound(searchParams.round, data.nextRound)}
      initialTab={readTab(searchParams.tab)}
      serverNow={serverNow}
    />
  )
}
