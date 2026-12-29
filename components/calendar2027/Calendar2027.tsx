'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Flag27 } from '@/components/frame2027/icons'
import { Track } from '@/components/fh27/Track'
import Tabs27 from '@/components/fh27/Tabs'
import { LOCK_LABEL } from '@/components/fh27/dates'
import type { CircuitMap } from '@/lib/season2027'

export interface CalendarSession27 {
  name: string
  /** "Fri 12 Mar". */
  day: string
  /** The ISO instant, once the official timetable is published. */
  start?: string
  /** True for the session the F1 Fantasy lock falls on. */
  lock: boolean
}

export interface CalendarRound27 {
  round: number
  full: string
  circuit: string
  country: string
  flag: string
  /** "12\u201314 Mar". */
  dates: string
  /** The month the race Sunday falls in, e.g. "March". */
  month: string
  sprint: boolean
  tz: string
  map: CircuitMap
  sessions: CalendarSession27[]
  lastWinner: { name: string; year: number } | null
  firstGP: number | null
  circuitLength: string | null
  /** The winner of this round in 2027, once the result has been added. */
  winner: string | null
}

type Filter = 'all' | 'up' | 'done' | 'sprint'

const FILTERS: readonly (readonly [Filter, string])[] = [
  ['all', 'All'],
  ['up', 'Upcoming'],
  ['done', 'Completed'],
  ['sprint', 'Sprint weekends'],
]

const TBC = 'To be confirmed'

/**
 * The race calendar: 24 rounds grouped by month, filtered four ways, with one
 * round open at a time. The next race is open when the page loads.
 */
export default function Calendar2027({
  rounds, nextRound, seasonStart,
}: {
  rounds: CalendarRound27[]
  nextRound: number
  /** "Bahrain on 12 March", for the empty state. */
  seasonStart: string
}) {
  const [filter, setFilter] = useState<Filter>('all')
  const [open, setOpen] = useState<number | null>(nextRound)
  // "Your time" depends on the reader's clock, so it waits for the browser
  // rather than printing the server's timezone and then changing.
  const [local, setLocal] = useState(false)
  useEffect(() => setLocal(true), [])

  const keep: Record<Filter, (r: CalendarRound27) => boolean> = {
    all: () => true,
    up: r => r.round >= nextRound,
    done: r => r.round < nextRound,
    sprint: r => r.sprint,
  }
  const shown = rounds.filter(keep[filter])

  // Month headings, in calendar order, with the rounds that survived the filter.
  const months: [string, CalendarRound27[]][] = []
  for (const r of shown) {
    const last = months[months.length - 1]
    if (last && last[0] === r.month) last[1].push(r)
    else months.push([r.month, [r]])
  }

  // "Your time" waits for the browser, so the server never prints its own zone.
  const time = (iso: string, zone?: string) =>
    !zone && !local
      ? '\u2013'
      : new Date(iso).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: zone })

  const complete = nextRound - 1

  return (
    <>
      <div className="w phd">
        <h1>Race Calendar</h1>
        <p className="st">
          All 24 rounds of the 2027 Formula 1 season, with session times, sprint weekends and
          circuit details in one place.
        </p>
      </div>

      <div className="w end">
        <div className="bar2">
          <Tabs27 label="Filter rounds" value={filter} items={FILTERS} onSelect={setFilter} />
          <span className="sp lede">{complete} of 24 rounds complete</span>
        </div>

        {months.length ? months.map(([month, list]) => (
          <section className="mon" key={month}>
            <h2>{month}</h2>
            <div>
              {list.map(r => {
                const done = r.round < nextRound
                const current = r.round === nextRound
                return (
                  <details
                    className={`cr ${done ? 'done-r' : current ? 'cur' : ''}`}
                    key={r.round}
                    id={`cal-${r.round}`}
                    open={open === r.round}
                    onToggle={e => {
                      if ((e.currentTarget as HTMLDetailsElement).open) setOpen(r.round)
                      else setOpen(o => (o === r.round ? null : o))
                    }}
                  >
                    <summary>
                      <span className="num r">{r.round}</span>
                      <Flag27 code={r.flag} height={26} />
                      <span>
                        <h3>{r.full}</h3>
                        <small>{r.circuit}, {r.country}</small>
                      </span>
                      <span className="dt">
                        {r.dates}
                        {r.sprint ? <span>Sprint</span> : null}
                      </span>
                      <span className="sx">
                        {done ? (r.winner ? `${r.winner} wins` : 'Completed') : current ? 'Next race' : ''}
                      </span>
                      <Track map={r.map} width={2} start={false} className="o" />
                      <span className="pm" aria-hidden="true">+</span>
                    </summary>
                    <div className="in">
                      <table className="tl">
                        <thead>
                          <tr>
                            <th>Session</th>
                            <th>Day</th>
                            <th>Track time</th>
                            <th>Your time</th>
                          </tr>
                        </thead>
                        <tbody>
                          {r.sessions.map(s => (
                            <tr key={s.name}>
                              <td>{s.name}{s.lock ? <em>{LOCK_LABEL}</em> : null}</td>
                              <td>{s.day}</td>
                              {s.start ? (
                                <>
                                  <td>{time(s.start, r.tz)}</td>
                                  <td>{time(s.start)}</td>
                                </>
                              ) : (
                                <td colSpan={2}>{TBC}</td>
                              )}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <div>
                        <dl className="kv" style={{ marginBottom: '20px' }}>
                          <div>
                            <dt>Last winner here</dt>
                            <dd>
                              {r.lastWinner ? r.lastWinner.name : 'To be added'}
                              {r.lastWinner ? <span className="num">{r.lastWinner.year}</span> : null}
                            </dd>
                          </div>
                          <div>
                            <dt>First Grand Prix</dt>
                            <dd>{r.firstGP ?? 'To be added'}</dd>
                          </div>
                          <div>
                            <dt>Circuit length</dt>
                            <dd>{r.circuitLength ?? 'To be added'}</dd>
                          </div>
                        </dl>
                        <Link className="btn" href={`/race-hub?round=${r.round}`}>Open in Race Hub</Link>
                      </div>
                    </div>
                  </details>
                )
              })}
            </div>
          </section>
        )) : (
          <div className="empty">
            <b>No completed rounds yet</b>
            The season starts in {seasonStart}. Finished rounds will appear here with their winners.
          </div>
        )}
      </div>
    </>
  )
}
