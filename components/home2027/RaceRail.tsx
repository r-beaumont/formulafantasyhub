'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Flag27 } from '@/components/frame2027/icons'
import { Track } from '@/components/fh27/Track'
import Countdown from '@/components/fh27/Countdown'
import { LOCK_LABEL, plannedSessions } from '@/components/fh27/dates'
import type { Round2027 } from '@/lib/season2027'

export type RailRound = Pick<
  Round2027, 'round' | 'full' | 'flag' | 'circuit' | 'start' | 'sprint' | 'sessions' | 'tz' | 'map'
>

export interface RaceRailProps {
  round: RailRound
  /** "12 to 14 March 2027". */
  dates: string
  /** The four circuit facts under the session list. */
  facts: [string, string, string?][]
  /** The moment the server rendered, so the first paint matches. */
  serverNow: number
}

type Zone = 'track' | 'your' | 'utc'

/**
 * The next race card. It carries the countdown to the F1 Fantasy lock, the
 * weekend's sessions and the circuit facts, all for `nextRound()`.
 */
export default function RaceRail({ round, dates, facts, serverNow }: RaceRailProps) {
  const [zone, setZone] = useState<Zone>('track')
  const sessions = plannedSessions(round)
  // The times, and with them the time-zone control and the countdown to the
  // lock, appear only once `sessions` is filled in.
  const timed = Boolean(sessions[0].start)
  const timeZone = zone === 'track' ? round.tz : zone === 'utc' ? 'UTC' : undefined

  const fmtTime = (iso: string) =>
    new Date(iso).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone })
  const fmtDay = (iso: string) =>
    new Date(iso)
      .toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone })
      .replace(',', '')

  return (
    <aside className="rail" id="rail" aria-label="Next race">
      <div className="rh">
        <p className="a">
          <Flag27 code={round.flag} height={18} />
          Round {round.round}, 2027 season{round.sprint ? ', sprint weekend' : ''}
        </p>
        <div className="hd">{round.full}</div>
        <p>{round.circuit}<br />{dates}</p>
        <Track map={round.map} width={3} pulse="#E8002D" className="trk" />
      </div>

      <div className="lk">
        <p>{timed ? LOCK_LABEL : 'Race weekend begins in'}</p>
        <Countdown round={round} serverNow={serverNow} />
        <p>Line-ups lock when {round.sprint ? 'the Sprint' : 'Qualifying'} starts.</p>
      </div>

      <section className="ses">
        <div className="h">
          Session times{' '}
          {timed ? (
            <div className="seg" role="group" aria-label="Show session times in">
              {(['track', 'your', 'utc'] as Zone[]).map(v => (
                <button key={v} type="button" aria-pressed={v === zone} onClick={() => setZone(v)}>
                  {v === 'track' ? 'Track' : v === 'your' ? 'Your time' : 'UTC'}
                </button>
              ))}
            </div>
          ) : (
            <span style={{ fontWeight: 400, color: 'var(--muted)' }}>To be confirmed</span>
          )}
        </div>
        <ol>
          {sessions.map(s => (
            <li className={s.lock ? 'lock' : undefined} key={s.name}>
              <span>{s.name}</span>
              <span className="d">{s.start ? fmtDay(s.start) : s.day}</span>
              {s.start ? <span className="num">{fmtTime(s.start)}</span> : null}
            </li>
          ))}
        </ol>
      </section>

      <dl>
        {facts.map(([k, v, note]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
            {note ? <dd>{note}</dd> : null}
          </div>
        ))}
      </dl>

      <div className="go">
        <Link className="t" href={`/race-hub?round=${round.round}`}>Open Race Hub</Link>
        <Link href={`/race-hub?round=${round.round}&tab=overview`}>See circuit insights</Link>
      </div>
    </aside>
  )
}
