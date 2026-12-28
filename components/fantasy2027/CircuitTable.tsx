'use client'

import { useState } from 'react'
import { Flag27 } from '@/components/frame2027/icons'
import { RANK } from '@/components/racehub2027/levels'
import type { InsightsCircuitRow } from '@/lib/season2027'

export interface CircuitTableRow extends InsightsCircuitRow {
  /** LOW, MEDIUM or HIGH for this circuit, or null where it is unknown. */
  level: string | null
}

type Key = 'circuit' | 'level' | 'y2023' | 'y2024' | 'y2025' | 'y2026' | 'avg'

const LEVEL_RANK: Record<string, number> = { LOW: 1, MEDIUM: 2, HIGH: 3 }
const YEARS: Key[] = ['y2023', 'y2024', 'y2025', 'y2026']

/**
 * Overtakes or DNFs per race, 2023 to 2026, with the average as a bar. Every
 * column heading sorts; a dash means no race was held there that year.
 */
export default function CircuitTable({
  rows, metric,
}: {
  rows: CircuitTableRow[]
  /** Overtakes colour high as good; DNFs colour high as bad. */
  metric: 'ot' | 'dnf'
}) {
  const [sort, setSort] = useState<Key>('avg')
  const [dir, setDir] = useState(-1)
  const overtakes = metric === 'ot'

  const withAvg = rows.map(r => {
    const seen = YEARS.map(y => r[y as 'y2023']).filter((v): v is number => typeof v === 'number')
    return { ...r, avg: seen.length ? seen.reduce((a, b) => a + b, 0) / seen.length : null }
  })

  const averages = withAvg.map(r => r.avg).filter((v): v is number => v !== null).sort((a, b) => a - b)
  const high = averages[Math.floor(averages.length * 0.75)]
  const low = averages[Math.floor(averages.length * 0.35)]
  const max = averages[averages.length - 1] ?? 1

  const colour = (avg: number | null) => {
    if (avg === null) return 'var(--muted)'
    return overtakes
      ? avg >= high ? 'var(--green)' : avg <= low ? 'var(--redtext)' : 'var(--amber)'
      : avg >= 3 ? 'var(--redtext)' : avg >= 1.5 ? 'var(--amber)' : 'var(--green)'
  }

  const value = (r: typeof withAvg[number]): string | number | null =>
    sort === 'circuit' ? r.circuit : sort === 'level' ? (r.level ? LEVEL_RANK[r.level] : null) : r[sort]

  const sorted = withAvg.slice().sort((a, b) => {
    const x = value(a)
    const y = value(b)
    if (x === null || x === undefined) return y === null || y === undefined ? 0 : 1
    if (y === null || y === undefined) return -1
    return dir * (typeof x === 'string' ? x.localeCompare(String(y)) : x - Number(y))
  })

  const choose = (key: Key) => {
    if (sort === key) setDir(d => -d)
    else { setSort(key); setDir(key === 'circuit' ? 1 : -1) }
  }

  const Head = ({ k, label, className }: { k: Key; label: string; className?: string }) => (
    <th
      className={className}
      aria-sort={sort === k ? (dir < 0 ? 'descending' : 'ascending') : 'none'}
    >
      <button type="button" onClick={() => choose(k)}>
        {label}{sort === k ? (dir < 0 ? ' \u2193' : ' \u2191') : ''}
      </button>
    </th>
  )

  return (
    <>
      <p className="lede">
        {overtakes ? 'Overtakes' : 'DNFs'} per race, 2023 to 2026. Select any column heading to
        sort. A dash means no race was held there that year. The 2026 Bahrain Grand Prix ran at
        Sepang, so it is not counted for Bahrain.
      </p>
      <div className="itw">
        <table className="it">
          <thead>
            <tr>
              <Head k="circuit" label="Circuit" />
              <Head k="level" label={overtakes ? 'Overtaking difficulty' : 'Rain risk'} className="lft" />
              <Head k="y2023" label="2023" />
              <Head k="y2024" label="2024" />
              <Head k="y2025" label="2025" />
              <Head k="y2026" label="2026" />
              <Head k="avg" label="Average" />
              <th className="bw" />
            </tr>
          </thead>
          <tbody>
            {sorted.map(r => (
              <tr key={r.circuit} style={{ '--c': colour(r.avg) } as React.CSSProperties}>
                <td><Flag27 code={r.flag} height={16} />{r.circuit}</td>
                <td className="lft lv">
                  <i className="sq" style={{ '--c': r.level ? RANK[r.level][1] : 'transparent' } as React.CSSProperties} />
                  {r.level ? RANK[r.level][0] : 'TBA'}
                </td>
                {YEARS.map(y => (
                  <td className="num" key={y}>{r[y as 'y2023'] ?? '\u2013'}</td>
                ))}
                <td className="num av">
                  {r.avg === null ? '\u2013' : overtakes ? Math.round(r.avg) : r.avg.toFixed(1)}
                </td>
                <td className="bw">
                  <i style={{ '--w': r.avg === null ? 0 : (r.avg / max) * 100 } as React.CSSProperties} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
