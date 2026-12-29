'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Flag27 } from '@/components/frame2027/icons'
import Countdown, { countdownParts } from '@/components/fh27/Countdown'
import { LOCK_LABEL } from '@/components/fh27/dates'
import OverviewTab from './OverviewTab'
import InfoTab from './InfoTab'
import WeatherTab from './WeatherTab'
import PitwallTab from './PitwallTab'
import type { HubData } from '@/lib/racehub2027'
import { HUB_TABS, readRound, readTab, type HubTab } from './query'

/**
 * The Race Hub.
 *
 * The selected round is one piece of state and everything on the page is
 * worked out from it, so a click on the strip or on a flag in the chart moves
 * the title, map, snapshot, bars, chart, sessions, weather and Pitwall
 * together and keeps the current tab. The address bar follows the state and
 * never drives a redraw: if `history` refuses the call, the page has already
 * changed.
 */
export default function RaceHub({
  data, initialRound, initialTab, serverNow,
}: {
  data: HubData
  initialRound: number
  initialTab: HubTab
  serverNow: number
}) {
  const [round, setRound] = useState(initialRound)
  const [tab, setTab] = useState<HubTab>(initialTab)
  const [metric, setMetric] = useState<'avg' | 'dnf'>('avg')
  const [zone, setZone] = useState<'track' | 'your' | 'utc'>('track')
  const [now, setNow] = useState(serverNow)
  const strip = useRef<HTMLDivElement>(null)

  const r = data.rounds.find(x => x.round === round) ?? data.rounds[0]
  const done = r.round < data.nextRound
  // The countdown reads the official timetable, which `sessions` has already
  // been filled out from, so it is given the raw list.
  const clockRound = { start: r.start, sprint: r.sprint, sessions: r.rawSessions }

  // The clock takes over once the page is up, so the first paint matches the
  // server and nothing on the page waits on it.
  useEffect(() => {
    setNow(Date.now())
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  // The address bar follows the state. `history.state` is kept so the router's
  // own back and forward still work, and a refusal is ignored.
  useEffect(() => {
    const query = `?round=${round}${tab !== 'overview' ? `&tab=${tab}` : ''}`
    try {
      window.history.replaceState(window.history.state, '', query)
    } catch { /* some embeds block it; the page has already redrawn */ }
  }, [round, tab])

  // Back and forward read the URL again, so an opened link keeps working.
  useEffect(() => {
    const onPop = () => {
      const q = new URLSearchParams(window.location.search)
      setRound(readRound(q.get('round'), data.nextRound))
      setTab(readTab(q.get('tab')))
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [data.nextRound])

  // A link to the Race Hub clicked while already on it changes the circuit
  // here, because the page itself does not reload.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const link = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!link || link.target === '_blank') return
      const url = new URL(link.href)
      if (url.origin !== window.location.origin || url.pathname !== '/race-hub') return
      e.preventDefault()
      setRound(readRound(url.searchParams.get('round'), data.nextRound))
      setTab(readTab(url.searchParams.get('tab')))
      window.scrollTo({ top: 0 })
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [data.nextRound])

  // Keep the selected round in view in the sideways strip.
  useEffect(() => {
    const el = strip.current
    const button = el?.querySelector<HTMLElement>('[aria-pressed="true"]')
    if (el && button) el.scrollLeft = button.offsetLeft - el.clientWidth / 2 + 30
  }, [round])

  const chooseRound = useCallback((n: number, fromChart: boolean) => {
    setRound(n)
    if (fromChart) {
      // Keep the chart where it is under the pointer, then put focus back on
      // the flag that was clicked, which is now the selected one.
      requestAnimationFrame(() => {
        document.querySelector<HTMLElement>(`#cmp [data-rr="${n}"]`)?.focus({ preventScroll: true })
      })
    }
  }, [])

  const counting = typeof countdownParts(clockRound, now) !== 'number'

  return (
    <main id="hub">
      <div className="w rhead">
        <div>
          <h1><Flag27 code={r.flag} height={44} /><span>{r.full}</span></h1>
          <p className="st">
            <b>{r.circuit}, {r.country}</b><br />
            Round {r.round} of 24, {r.dates}, {r.sprint ? 'sprint weekend' : 'standard weekend'}
          </p>
        </div>
        <div className="cnt">
          {done ? (
            <>
              <strong className="num">Completed</strong>
              <span>Round {r.round} is in the books</span>
            </>
          ) : (
            <>
              <Countdown round={clockRound} serverNow={serverNow} />
              <span>{counting ? `until ${LOCK_LABEL}` : 'until race weekend'}</span>
            </>
          )}
        </div>
      </div>

      <div className="w">
        <div className="rs" role="group" aria-label="Choose a round" ref={strip}>
          {data.rounds.map(x => (
            <button
              key={x.round}
              type="button"
              data-rr={x.round}
              aria-pressed={x.round === round}
              className={`${x.round < data.nextRound ? 'done-r' : ''} ${x.round === data.nextRound ? 'nxt' : ''}`}
              title={`Round ${x.round}: ${x.full}`}
              onClick={() => chooseRound(x.round, false)}
            >
              <Flag27 code={x.flag} height={16} />{x.code}
            </button>
          ))}
        </div>
        <div className="bar2" style={{ marginTop: '26px' }}>
          <div className="tabs" role="group" aria-label="Race Hub sections">
            {HUB_TABS.map(([v, label]) => (
              <button key={v} type="button" aria-pressed={v === tab} onClick={() => setTab(v)}>{label}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="w end" id="rhb">
        {tab === 'overview' ? (
          <OverviewTab
            round={r}
            rounds={data.rounds}
            benchmark={data.benchmark}
            metric={metric}
            onMetric={setMetric}
            onRound={chooseRound}
          />
        ) : null}
        {tab === 'info' ? (
          <InfoTab round={r} nextRound={data.nextRound} zone={zone} onZone={setZone} now={now} />
        ) : null}
        {tab === 'weather' ? <WeatherTab round={r} now={now} /> : null}
        {tab === 'pitwall' ? <PitwallTab round={r} /> : null}
      </div>
    </main>
  )
}
