'use client'

import { useEffect, useState } from 'react'
import { Flag27 } from '@/components/frame2027/icons'
import type { HubRound } from '@/lib/racehub2027'

/** The scale of each metric: the axis top, and the step between gridlines. */
const SCALE = { avg: { max: 160, step: 20 }, dnf: { max: 5, step: 1 } } as const

/** Where a value sits across the plot, as a percentage. */
const xOf = (n: number, max: number) => 3 + (n / max) * 94

const valueOf = (r: HubRound, metric: 'avg' | 'dnf') =>
  metric === 'avg' ? r.o?.overtakes.avg ?? null : r.o?.dnfs.avg ?? null

/**
 * "How it compares": every circuit's average on one axis, as a flag you can
 * select to load that circuit. Flags that would overlap are stacked, so none
 * covers another or the label; the plot grows taller when it needs to.
 */
export default function CompareChart({
  round, rounds, metric, onMetric, onRound,
}: {
  round: HubRound
  rounds: HubRound[]
  metric: 'avg' | 'dnf'
  onMetric: (m: 'avg' | 'dnf') => void
  onRound: (round: number, fromChart: boolean) => void
}) {
  // How much room a flag needs, in percent of the plot. The server and the
  // first client paint both use the desktop figure, so the markup matches;
  // the measured one takes over once the page is up.
  const [spacing, setSpacing] = useState(2.7)

  useEffect(() => {
    const measure = () => setSpacing(window.innerWidth > 860 ? 2.7 : 7.6)
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const { max, step } = SCALE[metric]
  const withValue = rounds.filter(r => valueOf(r, metric) !== null)

  // Lowest free level for each flag, working up from the axis.
  const placed: { x: number; level: number; r: HubRound }[] = []
  withValue
    .slice()
    .sort((a, b) => (valueOf(a, metric) as number) - (valueOf(b, metric) as number))
    .forEach(r => {
      const x = xOf(valueOf(r, metric) as number, max)
      let level = 0
      while (placed.some(p => p.level === level && Math.abs(p.x - x) < spacing)) level++
      placed.push({ x, level, r })
    })

  const gridlines = Array.from({ length: max / step + 1 }, (_, i) => i * step)
  const mine = withValue.find(r => r.round === round.round)
  const mineValue = mine ? (valueOf(mine, metric) as number) : null
  const markX = mineValue === null ? 0 : xOf(mineValue, max)
  const height = Math.max(216, Math.max(0, ...placed.map(p => p.level)) * 32 + 82)

  return (
    <section className="sec" id="cmp">
      <div className="sh">
        <div>
          <h2>How it compares</h2>
          <p>
            Average per race. Select a flag to load that circuit.
            {mine ? '' : ` ${round.full} has no ${metric === 'avg' ? 'overtaking' : 'DNF'} average yet.`}
          </p>
        </div>
        <div className="tabs" role="group" aria-label="Compare by">
          {([['avg', 'Overtakes'], ['dnf', 'DNFs']] as const).map(([v, label]) => (
            <button key={v} type="button" aria-pressed={v === metric} onClick={() => onMetric(v)}>{label}</button>
          ))}
        </div>
      </div>

      <div className="bz" style={{ height: `${height}px` }}>
        {gridlines.map(n => (
          <i className="gr" key={n} style={{ left: `${xOf(n, max)}%` }} />
        ))}
        {mine && mineValue !== null ? (
          <span className={`mk ${markX > 55 ? 'e' : ''}`} style={{ left: `${markX}%` }}>
            <b>{mine.name}</b>{' '}
            <span className="num">{metric === 'avg' ? mineValue : mineValue.toFixed(2)}</span>
          </span>
        ) : null}
        {placed.map(p => {
          const v = valueOf(p.r, metric) as number
          return (
            <button
              key={p.r.round}
              type="button"
              data-rr={p.r.round}
              aria-pressed={p.r.round === round.round}
              aria-label={`${p.r.full}, ${v}`}
              title={`${p.r.full}: ${v}`}
              style={{ left: `${p.x}%`, bottom: `${20 + p.level * 32}px` }}
              onClick={() => onRound(p.r.round, true)}
            >
              <Flag27 code={p.r.flag} height={20} />
            </button>
          )
        })}
      </div>

      <div className="ax num" aria-hidden="true">
        {gridlines.map(n => (
          <span key={n} style={{ left: `${xOf(n, max)}%` }}>{n}</span>
        ))}
      </div>
    </section>
  )
}
