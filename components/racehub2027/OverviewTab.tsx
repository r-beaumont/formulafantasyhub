'use client'

import { NeonTrack } from '@/components/fh27/Track'
import { RANK, dnfLevel } from './levels'
import CompareChart from './CompareChart'
import type { CircuitYearly } from '@/lib/season2027'
import type { HubRound } from '@/lib/racehub2027'

const YEARS = [2023, 2024, 2025, 2026] as const

/** One key/value row of the circuit snapshot, or "To be added". */
function Kv({ label, value, note }: { label: string; value?: string | number | null; note?: string | number | null }) {
  return (
    <div>
      <dt>{label}</dt>
      {value
        ? <dd>{value}{note ? <span className="num">{note}</span> : null}</dd>
        : <dd className="no">To be added</dd>}
    </div>
  )
}

interface ProfileProps {
  /** "o" for overtaking, "d" for DNFs: it keys the bars so they animate. */
  id: 'o' | 'd'
  title: string
  data: CircuitYearly
  /** The level that colours the bars, or null where it is unknown. */
  level: string | null
  /** What the level is a level of, e.g. "grid importance". */
  kind: string
  text: string
  /** The top of the shared scale, the same for every circuit. */
  max: number
  /** Show the average to two decimal places. */
  decimals?: boolean
  /** The all-circuit average, marked in white on the average bar. */
  benchmark: number
}

/**
 * One bar chart: a row per season plus the average, on a scale shared by every
 * circuit, with the all-circuit average marked in white. The bars keep their
 * identity across rounds, so the stylesheet slides them to the new value.
 */
function Profile({ id, title, data, level, kind, text, max, decimals, benchmark }: ProfileProps) {
  const rows: [string, number | null][] = [
    ...YEARS.map(y => [String(y), data[`y${y}` as keyof CircuitYearly] as number | null] as [string, number | null]),
    ['Average', data.avg],
  ]

  return (
    <div className="rp" style={{ '--c': level ? RANK[level][1] : 'var(--muted)' } as React.CSSProperties}>
      <div className="rh2">
        <h3>{title}</h3>
        {level ? (
          <p className="lv2">
            <i className="sq" style={{ '--c': RANK[level][1] } as React.CSSProperties} />
            {RANK[level][0]} {kind}
          </p>
        ) : null}
      </div>
      <p className="tx2">{text}</p>
      <div className="rb">
        {rows.map(([year, n]) => {
          const ok = typeof n === 'number'
          const average = year === 'Average'
          return (
            <div className={`rr${average ? ' av' : ''}`} key={year}>
              <span>{year}</span>
              <b>
                <i data-bar={id + year} style={{ width: ok ? `${(n as number) / max * 100}%` : '0%' }} />
                {ok && average ? (
                  <u style={{ left: `${benchmark / max * 100}%` }} title={`All circuits: ${benchmark}`} />
                ) : null}
                {ok ? null : <em>{average ? 'To be added' : 'No race'}</em>}
              </b>
              <span className="v">
                {ok ? (decimals && average ? (n as number).toFixed(2) : n) : '\u2013'}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

const GRID_TEXT: Record<string, string> = {
  HIGH: 'Qualifying position is critical here.',
  MEDIUM: 'Passing is possible, but grid position still matters.',
  LOW: 'An overtaking-friendly circuit.',
}

export default function OverviewTab({
  round, rounds, benchmark, metric, onMetric, onRound,
}: {
  round: HubRound
  rounds: HubRound[]
  benchmark: { ot: number; dnf: number }
  metric: 'avg' | 'dnf'
  onMetric: (m: 'avg' | 'dnf') => void
  onRound: (round: number, fromChart: boolean) => void
}) {
  const o = round.o
  const dnfs = o?.dnfs
  const dnfLvl = dnfs && dnfs.avg !== null ? dnfLevel(dnfs.avg) : null
  const anyFigures = Boolean(o && (o.dnfs.avg !== null || o.overtakes.avg !== null))
  const lastYear = o?.lastWinner?.year

  return (
    <>
      <div className="snap">
        <div>
          <div className="map">
            {/* Keyed by round so the red line draws itself again each time. */}
            <NeonTrack key={round.round} map={round.map} />
            <p>
              <span>{round.circuit}</span>
              <span>Layout from open f1-circuits data (MIT)</span>
            </p>
          </div>
          {o?.description ? <p className="desc">{o.description}</p> : null}
        </div>

        <div>
          <h3>Circuit snapshot</h3>
          <dl className="kv">
            <Kv label="Last winner here" value={o?.lastWinner?.name} note={o?.lastWinner?.year} />
            <Kv label="Total Grands Prix" value={o?.totalGPs} />
            <Kv label="First Grand Prix" value={o?.firstGP} />
            <Kv label="Circuit length" value={o?.circuitLength} />
            <Kv label="Track speed" value={o?.trackSpeed} />
          </dl>
          <h3>Circuit records</h3>
          <dl className="kv">
            <Kv label="Most wins, driver" value={o?.mostWinsDriver} note={o?.mostWinsDriverCount} />
            <Kv label="Most wins, constructor" value={o?.mostWinsConstructor} note={o?.mostWinsConstructorCount} />
            <Kv label="Most poles, driver" value={o?.mostPolesDriver} note={o?.mostPolesDriverCount} />
            <Kv label="Most poles, constructor" value={o?.mostPolesConstructor} note={o?.mostPolesConstructorCount} />
          </dl>
        </div>
      </div>

      <section className="sec">
        <div className="sh">
          <div>
            <h2>Racing profile: {round.name}</h2>
            <p>
              {anyFigures
                ? 'Every circuit uses the same scale, so bar lengths compare directly. The white mark is the average of all circuits.'
                : ''}
            </p>
          </div>
        </div>
        {anyFigures && o && dnfs ? (
          <div className="prof">
            <Profile
              id="o"
              title="Overtaking"
              data={o.overtakes}
              level={o.overtakes.avg === null ? null : o.gridImportance || null}
              kind="grid importance"
              text={
                o.overtakes.avg === null
                  ? 'Overtaking figures for this circuit are still to be added.'
                  : GRID_TEXT[o.gridImportance ?? ''] ?? 'Grid importance is still to be added.'
              }
              max={300}
              benchmark={benchmark.ot}
            />
            <Profile
              id="d"
              title="DNF history"
              data={dnfs}
              level={dnfLvl}
              kind="DNF risk"
              text="Cars that failed to finish or start, disqualifications included."
              max={8}
              decimals
              benchmark={benchmark.dnf}
            />
          </div>
        ) : (
          <div className="empty">
            <b>No recent races here</b>
            Formula 1 last raced at this circuit in {lastYear ?? 'an earlier season'}, so there are
            no 2023 to 2026 figures to show.
          </div>
        )}
      </section>

      <CompareChart
        round={round}
        rounds={rounds}
        metric={metric}
        onMetric={onMetric}
        onRound={onRound}
      />
    </>
  )
}
