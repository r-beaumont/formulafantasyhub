'use client'

import { useEffect, useState } from 'react'
import { daysUntil, lockIndex, plannedSessions } from './dates'
import type { Round2027 } from '@/lib/season2027'

type RoundLike = Pick<Round2027, 'start' | 'sprint' | 'sessions'>

/** The ISO instant the F1 Fantasy lock falls on, or null while times are unknown. */
function lockStart(round: RoundLike): string | null {
  return plannedSessions(round)[lockIndex(round.sprint)].start ?? null
}

/**
 * What the countdown reads at a given moment: a live clock down to the F1
 * Fantasy lock once the official times are published, and the days until the
 * weekend begins before that.
 */
export function countdownParts(round: RoundLike, now: number): { d?: number; h: number; m: number; s: number } | number {
  const iso = lockStart(round)
  if (!iso) return daysUntil(round.start, now)
  const secs = Math.max(0, Math.floor((Date.parse(iso) - now) / 1000))
  return {
    d: Math.floor(secs / 86400) || undefined,
    h: Math.floor((secs % 86400) / 3600),
    m: Math.floor((secs % 3600) / 60),
    s: secs % 60,
  }
}

const p2 = (n: number) => String(n).padStart(2, '0')

function Parts({ round, now }: { round: RoundLike; now: number }) {
  const v = countdownParts(round, now)
  if (typeof v === 'number') return <>{v === 1 ? '1 day' : `${v} days`}</>
  if (!v.d && !v.h && !v.m && !v.s) return <>Locked</>
  return (
    <>
      {v.d ? <>{v.d}<span className="un">d</span></> : null}
      {p2(v.h)}<span className="un">h</span>
      {p2(v.m)}<span className="un">m</span>
      {p2(v.s)}<span className="un">s</span>
    </>
  )
}

/**
 * The live countdown. The first paint uses `serverNow`, the moment the page
 * was rendered, so the server and the browser agree; the clock takes over on
 * the next tick after the page loads.
 */
export default function Countdown({
  round,
  serverNow,
  className,
}: {
  round: RoundLike
  serverNow: number
  className?: string
}) {
  const [now, setNow] = useState(serverNow)

  useEffect(() => {
    setNow(Date.now())
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <strong className={className ?? 'num'}>
      <Parts round={round} now={now} />
    </strong>
  )
}
