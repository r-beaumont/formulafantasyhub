'use client'

import Link from 'next/link'
import { useState } from 'react'
import StandingsTable, { StandingsArrows, type RoundColumn } from '@/components/fh27/StandingsTable'
import type { StandingRow } from '@/lib/season2027'

const POINTS_NOTE = 'Points scored in every round, sprints included. Gold marks the best score.'

export interface HomeStandingsProps {
  /** 2026 until the first 2027 round is scored, then 2027. */
  season: number
  columns: RoundColumn[]
  drivers: StandingRow[]
  constructors: StandingRow[]
}

/**
 * The top five of the championship, sliding sideways through the rounds. The
 * heading follows `homeStandings()`: the final 2026 table until a 2027 round
 * is in, then the 2027 standings, with no code change.
 */
export default function HomeStandings({ season, columns, drivers, constructors }: HomeStandingsProps) {
  const [tab, setTab] = useState<'d' | 'c'>('d')

  return (
    <section className="w stand" id="stand">
      <div className="sh">
        <div>
          <h2>{season === 2027 ? '2027 standings' : 'Final 2026 standings'}: top five</h2>
          <p>{POINTS_NOTE}</p>
        </div>
        <div className="tabs" role="group" aria-label="Championship">
          {([['d', 'Drivers'], ['c', 'Constructors']] as const).map(([v, label]) => (
            <button key={v} type="button" aria-pressed={v === tab} onClick={() => setTab(v)}>{label}</button>
          ))}
        </div>
        <StandingsArrows id="tb" />
      </div>
      <div id="tb">
        <StandingsTable
          id="tb"
          key={tab}
          columns={columns}
          rows={tab === 'd' ? drivers : constructors}
          kind={tab}
          top={5}
        />
      </div>
      <Link className="btn full" href="/standings">Full standings</Link>
    </section>
  )
}
