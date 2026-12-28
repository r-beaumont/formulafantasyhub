'use client'

import { LOCK_LABEL } from '@/components/fh27/dates'
import type { HubRound } from '@/lib/racehub2027'

type Zone = 'track' | 'your' | 'utc'

/** The weekend's session list, in track, local or UTC time. */
export default function InfoTab({
  round, nextRound, zone, onZone, now,
}: {
  round: HubRound
  nextRound: number
  zone: Zone
  onZone: (z: Zone) => void
  now: number
}) {
  const timed = Boolean(round.sessions[0].start)
  const timeZone = zone === 'track' ? round.tz : zone === 'utc' ? 'UTC' : undefined

  let seenNext = false
  const rows = round.sessions.map(s => {
    const done = Boolean(s.start) && now > Date.parse(s.start as string) + (s.duration ?? 0) * 60_000
    const next = !done && !seenNext && Boolean(s.start)
    if (next) seenNext = true
    return {
      ...s,
      done,
      next,
      time: s.start
        ? new Date(s.start).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone })
        : '',
      dayLabel: s.start
        ? new Date(s.start)
            .toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone })
            .replace(',', '')
        : s.day,
    }
  })

  return (
    <>
      <div className="bar2">
        <div><h2>Session times</h2></div>
        {timed ? (
          <div className="seg" role="group" aria-label="Show session times in">
            {(['track', 'your', 'utc'] as Zone[]).map(v => (
              <button key={v} type="button" aria-pressed={v === zone} onClick={() => onZone(v)}>
                {v === 'track' ? 'Track' : v === 'your' ? 'Your time' : 'UTC'}
              </button>
            ))}
          </div>
        ) : null}
      </div>
      <ol className="sess">
        {rows.map(s => (
          <li className={s.lock ? 'lock' : undefined} key={s.name}>
            <span>
              <b>{s.name}</b>
              {s.lock ? <small>{LOCK_LABEL}</small> : null}
            </span>
            <span className="d">
              {s.dayLabel}
              {round.round < nextRound || s.done ? ', completed' : s.next ? ', next' : ''}
            </span>
            {s.time ? <span className="num">{s.time}</span> : <span className="tb">To be confirmed</span>}
          </li>
        ))}
      </ol>
    </>
  )
}
