'use client'

import { useEffect, useRef, useState } from 'react'
import { Flag27 } from '@/components/frame2027/icons'
import type { CircuitHistory, HistoryCircuit } from '@/lib/season2027'

/** "P4", "Pit lane", a status word, or a dash where there is no value. */
function place(v: number | string | null | undefined): string {
  if (v === null || v === undefined || v === '') return '\u2013'
  if (v === 'PL') return 'Pit lane'
  return Number.isNaN(Number(v)) ? String(v) : `P${Number(v)}`
}

/** A finish is gold for a win, plain for a podium, grey below, red for a retirement. */
function finishColour(v: number | string | null): string {
  const n = Number(v)
  if (Number.isNaN(n)) return 'var(--redtext)'
  return n === 1 ? 'var(--gold)' : n <= 3 ? 'var(--text)' : 'var(--muted)'
}

export interface DriverLook {
  flag: string
  color: string
}

/**
 * Every driver's career record at every circuit. The page opens on one
 * driver's history; picking another asks the server for it, so the browser is
 * never handed all 160 KB of the file at once.
 */
export default function DriverHistory({
  circuits, drivers, looks, teamColours, initialDriver, initialHistory,
}: {
  circuits: HistoryCircuit[]
  drivers: string[]
  /** Flag and team colour per driver, for the name banner. */
  looks: Record<string, DriverLook>
  /** The colour behind each season's row, by team. */
  teamColours: Record<string, string>
  initialDriver: string
  initialHistory: (CircuitHistory | null)[]
}) {
  const [driver, setDriver] = useState(initialDriver)
  const [circuit, setCircuit] = useState(0)
  const [history, setHistory] = useState(initialHistory)
  const [failed, setFailed] = useState(false)
  const cache = useRef<Record<string, (CircuitHistory | null)[]>>({ [initialDriver]: initialHistory })

  useEffect(() => {
    const known = cache.current[driver]
    if (known) { setHistory(known); setFailed(false); return }
    let cancelled = false
    fetch(`/api/driver-history?driver=${encodeURIComponent(driver)}`)
      .then(res => { if (!res.ok) throw new Error('history request failed'); return res.json() })
      .then(({ history: rows }) => {
        cache.current[driver] = rows
        if (!cancelled) { setHistory(rows); setFailed(false) }
      })
      .catch(() => { if (!cancelled) setFailed(true) })
    return () => { cancelled = true }
  }, [driver])

  const look = looks[driver] ?? { flag: '', color: 'var(--red)' }
  const here = history[circuit] ?? null
  const place27 = circuits.filter(c => c.on2027Calendar)
  const other = circuits.filter(c => !c.on2027Calendar)
  const chosen = circuits[circuit]
  const stats = here?.s

  const option = (c: HistoryCircuit) => (
    <option value={circuits.indexOf(c)} key={c.name}>{c.name}</option>
  )

  const tiles: [string, string | number][] = stats
    ? [
        ['Starts', stats[0]],
        ['Wins', stats[6]],
        ['Podiums', stats[5]],
        ['Best finish', place(stats[4])],
        ['Best grid', place(stats[3])],
        ['Average grid', place(stats[1])],
        ['Average finish', place(stats[2])],
        ['Median grid', place(stats[9])],
        ['Median finish', place(stats[10])],
        ['DNF rate', `${stats[7]}%`],
      ]
    : []

  return (
    <>
      <p className="lede">
        Every driver&rsquo;s career record at every circuit, up to the end of 2026.
      </p>

      <div className="sel">
        <label>
          Driver
          <select value={driver} onChange={e => setDriver(e.target.value)}>
            {drivers.map(d => <option key={d}>{d}</option>)}
          </select>
        </label>
        <label>
          Circuit
          <select value={circuit} onChange={e => setCircuit(Number(e.target.value))}>
            <optgroup label="2027 calendar">{place27.map(option)}</optgroup>
            <optgroup label="Not on the 2027 calendar">{other.map(option)}</optgroup>
          </select>
        </label>
      </div>

      <div className="dh" style={{ '--tc': look.color } as React.CSSProperties}>
        <h2><Flag27 code={look.flag} height={30} />{driver}</h2>
        <p>
          <Flag27 code={chosen.flag} height={14} />
          &nbsp;&nbsp;{chosen.name}
          {stats ? `, ${String(stats[8]).replace('-', ' to ')}` : ''}
        </p>
      </div>

      {failed ? (
        <div className="empty" style={{ marginTop: '24px' }}>
          <b>History could not load</b>
          {driver}&rsquo;s record did not answer. Try picking the driver again.
        </div>
      ) : here && stats ? (
        <>
          <div className="stt">
            {tiles.map(([label, v]) => (
              <div key={label}>
                <span>{label}</span>
                <b className="num">{v}</b>
              </div>
            ))}
          </div>
          <div className="itw">
            <table className="it tt hist">
              <thead>
                <tr>
                  <th>Year</th>
                  <th className="lft">Team</th>
                  <th>Grid</th>
                  <th>Finish</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {here.y.slice().reverse().map(([year, grid, finish, team, status], i) => (
                  <tr
                    key={`${year}-${i}`}
                    style={{ '--tc': teamColours[team] ?? 'var(--line2)' } as React.CSSProperties}
                  >
                    <td className="num" style={{ color: 'var(--text)' }}>{year}</td>
                    <td className="lft">{team}</td>
                    <td className="num">{place(grid)}</td>
                    <td className="num" style={{ fontWeight: 700, color: finishColour(finish) }}>{place(finish)}</td>
                    <td style={{ color: 'var(--muted)', fontSize: '15px' }}>{status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <div className="empty" style={{ marginTop: '24px' }}>
          <b>No history here yet</b>
          {driver} has not raced at this circuit.
        </div>
      )}
    </>
  )
}
