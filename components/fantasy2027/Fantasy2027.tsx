'use client'

import { useState } from 'react'
import Tabs27 from '@/components/fh27/Tabs'
import HowToPlay from './HowToPlay'
import ChipOverview from './ChipOverview'
import CircuitTable, { type CircuitTableRow } from './CircuitTable'
import DriverHistory, { type DriverLook } from './DriverHistory'
import type { Chip2027, CircuitHistory, HistoryCircuit, ScoringTable } from '@/lib/season2027'

const TABS = [
  ['play', 'How to Play'],
  ['chips', 'Chip Overview'],
  ['ins', 'Insights'],
] as const

const INSIGHT_TABS = [
  ['hist', 'Driver History'],
  ['ot', 'Overtakes'],
  ['dnf', 'DNFs'],
] as const

export interface Fantasy2027Props {
  chips: Chip2027[]
  tables: ScoringTable[]
  notes: string[]
  overtakes: CircuitTableRow[]
  dnfs: CircuitTableRow[]
  circuits: HistoryCircuit[]
  drivers: string[]
  looks: Record<string, DriverLook>
  teamColours: Record<string, string>
  initialDriver: string
  initialHistory: (CircuitHistory | null)[]
}

/** The F1 Fantasy page: How to Play, Chip Overview and Insights. */
export default function Fantasy2027(props: Fantasy2027Props) {
  const [tab, setTab] = useState<typeof TABS[number][0]>('play')
  const [view, setView] = useState<typeof INSIGHT_TABS[number][0]>('hist')

  return (
    <>
      <div className="w phd">
        <h1>F1 Fantasy</h1>
        <p className="st">
          Chip decisions, circuit data and race-by-race strategy to help you build a winning team.
        </p>
      </div>

      <div className="w">
        <div className="bar2">
          <Tabs27 label="F1 Fantasy sections" value={tab} items={TABS} onSelect={setTab} />
        </div>
      </div>

      <div className="w end" id="fb">
        {tab === 'play' ? <HowToPlay tables={props.tables} notes={props.notes} /> : null}
        {tab === 'chips' ? <ChipOverview chips={props.chips} /> : null}
        {tab === 'ins' ? (
          <>
            <div className="bar2">
              <Tabs27 label="Insights" value={view} items={INSIGHT_TABS} onSelect={setView} />
            </div>
            <div id="fi">
              {view === 'hist' ? (
                <DriverHistory
                  circuits={props.circuits}
                  drivers={props.drivers}
                  looks={props.looks}
                  teamColours={props.teamColours}
                  initialDriver={props.initialDriver}
                  initialHistory={props.initialHistory}
                />
              ) : (
                <CircuitTable
                  key={view}
                  rows={view === 'ot' ? props.overtakes : props.dnfs}
                  metric={view === 'ot' ? 'ot' : 'dnf'}
                />
              )}
            </div>
          </>
        ) : null}
      </div>
    </>
  )
}
