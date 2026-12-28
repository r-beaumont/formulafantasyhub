'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Flag27 } from '@/components/frame2027/icons'
import type { StandingRow } from '@/lib/season2027'

export interface RoundColumn {
  round: number
  full: string
  flag: string
  code: string
}

/** Gold, silver and bronze for the top three, grey below. */
function posColour(p: number): string {
  return p === 1 ? 'var(--gold)' : p === 2 ? 'var(--silver)' : p === 3 ? 'var(--bronze)' : 'var(--muted)'
}

export interface StandingsTableProps {
  columns: RoundColumn[]
  /** Every row of the table, in championship order. */
  rows: StandingRow[]
  /** Drivers or constructors: it changes the sticky name and team columns. */
  kind: 'd' | 'c'
  /** Show only this many rows. The best-score marks still use every row. */
  top?: number
  /** Start scrolled to the first round rather than the most recent ones. */
  fromStart?: boolean
  /** Rendered beside the arrows, so the arrows can drive this table. */
  id: string
  /** Add the Poles column, as the full Standings page does. */
  poles?: boolean
  /** Show a dash instead of a position, for a season that has not started. */
  unranked?: boolean
  /** Makes each round heading a button that opens that race's result. */
  onRoundClick?: (round: number) => void
}

/**
 * The championship table, ported from the design. It slides sideways through
 * the rounds: the stylesheet pins the name, team and total columns, and the
 * round columns are sized here so a whole number of them is always in view.
 */
export default function StandingsTable({
  columns, rows, kind, top, fromStart, id, poles, unranked, onRoundClick,
}: StandingsTableProps) {
  const frame = useRef<HTMLDivElement>(null)
  const first = useRef(true)
  const driver = kind === 'd'

  const leader = rows[0]?.points ?? 0
  const best: Record<number, number> = {}
  rows.forEach(r =>
    Object.entries(r.byRound).forEach(([k, v]) => {
      best[Number(k)] = Math.max(best[Number(k)] ?? 1, v)
    }),
  )
  const shown = top ? rows.slice(0, top) : rows

  /**
   * Work out how wide a round column has to be for a whole number of them to
   * fit, then park the view on the most recent rounds the first time round.
   */
  const measure = useCallback((keepScroll: boolean) => {
    const f = frame.current
    if (!f || (!f.offsetParent && f.offsetWidth === 0)) return
    const q = (sel: string) => f.querySelector<HTMLElement>('thead ' + sel)?.offsetWidth ?? 0
    const wide = window.innerWidth > 860
    const avail =
      f.clientWidth - q('.p') - q('.nm') -
      (wide ? q('.tm') + (poles ? q('.ple') : 0) + q('.w1') + q('.po') + q('.ga') : 0) - q('.pt')
    if (avail <= 0) return
    const vis = Math.max(2, Math.floor(avail / (wide ? 49 : 46)))
    const col = avail / vis
    f.style.setProperty('--rc', col + 'px')
    f.dataset.step = String(Math.max(2, Math.floor(vis / 2)) * col)
    if (!keepScroll) f.scrollLeft = fromStart ? 0 : Math.max(0, (columns.length - vis) * col)
    edges()
  }, [columns.length, fromStart, poles])

  /** The fade on each side, and whether each arrow still has somewhere to go. */
  const edges = useCallback(() => {
    const f = frame.current
    if (!f) return
    const max = f.scrollWidth - f.clientWidth
    const l = f.scrollLeft > 2
    const r = f.scrollLeft < max - 2
    f.classList.toggle('l', l)
    f.classList.toggle('r', r)
    document.querySelectorAll<HTMLButtonElement>(`[data-t="${id}"]`).forEach(b => {
      b.disabled = b.dataset.go === '-1' ? !l : !r
    })
  }, [id])

  useLayoutEffect(() => {
    measure(!first.current)
    first.current = false
  }, [measure, kind, rows])

  useEffect(() => {
    const onResize = () => measure(true)
    window.addEventListener('resize', onResize)
    // Archivo changes the column widths once it lands, so measure again then.
    document.fonts?.ready.then(() => measure(true)).catch(() => {})
    return () => window.removeEventListener('resize', onResize)
  }, [measure])

  const cell = (v: number | undefined, round: number) =>
    v === undefined
      ? <td className="num rc" key={round}>&ndash;</td>
      : <td className={`num rc ${v === best[round] ? 'g1' : v > 0 ? 'g3' : ''}`} key={round}>{v}</td>

  return (
    <div
      className="fw"
      ref={frame}
      tabIndex={0}
      role="region"
      aria-label={`${driver ? 'Drivers' : 'Constructors'} standings, scroll sideways for every round`}
      onScroll={edges}
    >
      <table className={`fm ${driver ? '' : 'con'}${poles ? ' hp' : ''}`}>
        <thead>
          <tr>
            <th className="p"><span className="sr">Position</span></th>
            <th className="nm">{driver ? 'Driver' : 'Constructor'}</th>
            <th className="tm">{driver ? 'Team' : ''}</th>
            {columns.map(c => (
              <th className="rc" key={c.round} title={`Round ${c.round}: ${c.full}`}>
                {onRoundClick ? (
                  <button
                    type="button"
                    aria-label={`Open ${c.full} results`}
                    onClick={() => onRoundClick(c.round)}
                  >
                    <Flag27 code={c.flag} height={15} />{c.code}
                  </button>
                ) : (
                  <><Flag27 code={c.flag} height={15} />{c.code}</>
                )}
              </th>
            ))}
            {poles ? <th className="ple">Poles</th> : null}
            <th className="w1">Wins</th>
            <th className="po">Podiums</th>
            <th className="ga">Gap</th>
            <th className="pt">Points</th>
          </tr>
        </thead>
        <tbody>
          {shown.map((x, i) => {
            const words = x.name.split(' ')
            return (
              <tr key={x.name} style={{ '--tc': x.color } as React.CSSProperties}>
                <td className="p num" style={{ color: unranked ? 'var(--muted)' : posColour(i + 1) }}>
                  {unranked ? '\u2013' : i + 1}
                </td>
                <td className="nm">
                  <Flag27 code={x.flag} height={15} />
                  {driver ? (
                    <>
                      <span className="fn">{words.slice(0, -1).join(' ')} </span>
                      {words.slice(-1)}
                      <small>{x.team}</small>
                    </>
                  ) : x.name}
                </td>
                <td className="tm">{driver ? x.team : ''}</td>
                {columns.map(c => cell(x.byRound[c.round], c.round))}
                {poles ? <td className="num ple">{x.poles}</td> : null}
                <td className="num w1">{x.wins}</td>
                <td className="num po">{x.podiums}</td>
                <td className="num ga">{i && leader ? `\u2212${leader - x.points}` : '\u2013'}</td>
                <td className="num pt">{x.points}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

/** The pair of arrows that scroll a table by half a screen of rounds. */
export function StandingsArrows({ id }: { id: string }) {
  const go = (dir: number) => {
    const f = document.querySelector<HTMLElement>(`#${id} .fw`)
    if (!f) return
    f.scrollBy({
      left: dir * Number(f.dataset.step ?? 200),
      behavior: window.matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth',
    })
  }
  return (
    <div className="arr">
      {([[-1, 'earlier', 'M15 5l-7 7 7 7'], [1, 'later', 'M9 5l7 7-7 7']] as const).map(([n, word, d]) => (
        <button
          key={n}
          type="button"
          data-go={n}
          data-t={id}
          aria-label={`Show ${word} rounds`}
          onClick={() => go(n)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
            <path d={d} />
          </svg>
        </button>
      ))}
    </div>
  )
}
