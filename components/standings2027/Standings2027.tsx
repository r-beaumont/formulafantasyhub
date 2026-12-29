'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Flag27 } from '@/components/frame2027/icons'
import Tabs27 from '@/components/fh27/Tabs'
import StandingsTable, { StandingsArrows, type RoundColumn } from '@/components/fh27/StandingsTable'
import type { RaceResultSet, StandingRow } from '@/lib/season2027'

/** Gold, silver and bronze for the podium, grey below, red for a retirement. */
function posColour(p: number | string): string {
  if (typeof p !== 'number') return 'var(--redtext)'
  return p === 1 ? 'var(--gold)' : p === 2 ? 'var(--silver)' : p === 3 ? 'var(--bronze)' : 'var(--muted)'
}

const POINTS_NOTE = 'Points scored in every round, sprints included. Gold marks the best score.'

export interface StripRound {
  round: number
  full: string
  flag: string
  /** The winner's three-letter code for a finished season, or the race code. */
  badge: string
  /** "6 Dec" for a finished season, "12 Mar" for 2027. */
  date: string
  sprint: boolean
}

export interface Standings2027Props {
  /** 2027, or a finished season. */
  season: number
  /** The round columns of the championship table. */
  columns: RoundColumn[]
  drivers: StandingRow[]
  constructors: StandingRow[]
  /** The race calendar strip under the table. */
  strip: StripRound[]
  /** Every race result so far, keyed by round and session. */
  results: Record<string, { r: RaceResultSet; s: RaceResultSet | null }>
  /** The next 2027 round, for the strip's current and completed marks. */
  nextRound: number
  /** Sprint weekends in 2027, for the strip's description line. */
  sprintCount: number
  /** Why a team's official total differs from its results, where one does. */
  teamNote?: string
}

/**
 * The interactive half of the Standings page: the championship table, the
 * switch between Round by round and Race results, and the race calendar strip
 * that opens any race's full result.
 */
export default function Standings2027({
  season, columns, drivers, constructors, strip, results, nextRound, sprintCount, teamNote,
}: Standings2027Props) {
  const [kind, setKind] = useState<'d' | 'c'>('d')
  const [wanted, setWanted] = useState<'rounds' | 'race'>('rounds')
  const [round, setRound] = useState(0)
  const [session, setSession] = useState<'r' | 's'>('r')

  const past = season !== 2027
  // Race results appear for 2027 once the first race has one.
  const raced = strip.filter(s => results[String(s.round)])
  const view = raced.length ? wanted : 'rounds'
  const rounds = raced.map(s => s.round)
  const pick = rounds.includes(round) ? round : past ? rounds[0] : rounds[rounds.length - 1]
  const index = rounds.indexOf(pick)

  const set = results[String(pick)]
  const result = session === 's' && set?.s ? set.s : set?.r ?? null
  const sprintShown = Boolean(result && session === 's' && set?.s)

  const openRace = (n: number) => {
    setRound(n)
    setWanted('race')
    setSession('r')
    const el = document.getElementById('stt')
    if (el) {
      const top = el.getBoundingClientRect().top
      if (top < 120 || top > window.innerHeight * 0.6) {
        window.scrollTo({ top: top + window.scrollY - 140, behavior: 'instant' as ScrollBehavior })
      }
    }
  }

  const rows = kind === 'd' ? drivers : constructors

  return (
    <div className="w end">
      <section className="sec" id="stt">
        <div className="sh">
          <div>
            <h2>{view === 'race' ? 'Race results' : kind === 'd' ? 'Drivers' : 'Constructors'}</h2>
            <p>
              {view === 'race'
                ? 'Every classified result, race by race.'
                : POINTS_NOTE + (past ? ' Select a flag for that race\u2019s full result.' : '')
                  + (kind === 'c' && teamNote ? ' ' + teamNote : '')}
            </p>
          </div>
          {raced.length ? (
            <Tabs27
              label="Table view"
              value={view}
              items={[['rounds', 'Round by round'], ['race', 'Race results']] as const}
              onSelect={setWanted}
            />
          ) : null}
          {view === 'race' ? null : (
            <Tabs27
              label="Championship"
              value={kind}
              items={[['d', 'Drivers'], ['c', 'Constructors']] as const}
              onSelect={setKind}
            />
          )}
          {view === 'rounds' ? <StandingsArrows id="stb" /> : null}
        </div>

        <div id="stb">
          {view === 'rounds' ? (
            <StandingsTable
              key={`${season}-${kind}`}
              id="stb"
              columns={columns}
              rows={rows}
              kind={kind}
              fromStart
              poles
              unranked={!rows.some(r => r.points)}
              onRoundClick={past ? openRace : undefined}
            />
          ) : result ? (
            <>
              <div className="rsel">
                <label>
                  Race
                  <select
                    value={pick}
                    onChange={e => { setRound(Number(e.target.value)); setSession('r') }}
                  >
                    {raced.map(s => (
                      <option value={s.round} key={s.round}>Round {s.round}: {s.full}</option>
                    ))}
                  </select>
                </label>
                {set?.s ? (
                  <Tabs27
                    label="Session"
                    value={session}
                    items={[['r', 'Race'], ['s', 'Sprint']] as const}
                    onSelect={setSession}
                  />
                ) : null}
                <div className="arr">
                  <button
                    type="button"
                    aria-label="Previous race"
                    disabled={index <= 0}
                    onClick={() => { setRound(rounds[index - 1]); setSession('r') }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M15 5l-7 7 7 7" /></svg>
                  </button>
                  <button
                    type="button"
                    aria-label="Next race"
                    disabled={index >= rounds.length - 1}
                    onClick={() => { setRound(rounds[index + 1]); setSession('r') }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M9 5l7 7-7 7" /></svg>
                  </button>
                </div>
              </div>

              <div className="rtl">
                <h3><Flag27 code={result.flag} height={26} />{result.full}</h3>
                <p>{result.circuit}, {result.date} {season}{sprintShown ? ', Sprint' : ''}</p>
              </div>

              <div className="itw">
                <table className="it tt rc2" style={{ marginTop: 0 }}>
                  <thead>
                    <tr>
                      <th></th>
                      <th className="lft">Driver</th>
                      <th className="lft tm">Team</th>
                      <th>Grid</th>
                      <th className="gn">Gained</th>
                      <th className="gp">Time or gap</th>
                      <th>Points</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.rows.map(z => {
                      const gained =
                        typeof z.grid === 'number' && typeof z.position === 'number'
                          ? z.grid - z.position
                          : null
                      return (
                        <tr key={z.driver} style={{ '--tc': z.color } as React.CSSProperties}>
                          <td className="num" style={{ color: posColour(z.position) }}>{z.position}</td>
                          <td className="nmx"><Flag27 code={z.flag} height={16} />{z.driver}</td>
                          <td className="tm">{z.team}</td>
                          <td className="num">{z.grid === null ? '\u2013' : z.grid === 'PL' ? 'Pit' : z.grid}</td>
                          <td
                            className="num gn"
                            style={{ color: gained ? (gained > 0 ? 'var(--green)' : 'var(--redtext)') : 'var(--muted)' }}
                          >
                            {!gained ? '\u2013' : gained > 0 ? `+${gained}` : `\u2212${-gained}`}
                          </td>
                          <td className="gp">{z.time || '\u2013'}</td>
                          <td className="num pp">{z.points || 0}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </>
          ) : null}
        </div>
      </section>

      <section className="sec">
        <div className="sh">
          <div>
            <h2>{season} race calendar</h2>
            <p>
              {past
                ? `${strip.length} rounds. The code is the race winner. Select a race for its full result.`
                : `24 rounds, ${sprintCount} sprint weekends.`}
            </p>
          </div>
          {past ? null : <Link className="more" href="/calendar">Full calendar</Link>}
        </div>

        <div className="sn">
          {strip.map(s => {
            const cls = [
              s.sprint ? 'spx' : '',
              !past && s.round === nextRound ? 'cur' : !past && s.round < nextRound ? 'done-r' : '',
            ].join(' ').trim()
            const inner = (
              <>
                {s.date}
                <Flag27 code={s.flag} height={20} />
                <b>{s.badge}</b>
              </>
            )
            return past ? (
              <button
                type="button"
                className={cls}
                key={s.round}
                title={s.full}
                onClick={() => openRace(s.round)}
              >
                {inner}
              </button>
            ) : (
              <Link className={cls} href={`/race-hub?round=${s.round}`} key={s.round} title={s.full}>
                {inner}
              </Link>
            )
          })}
        </div>

        <p className="key">
          <span><i />Sprint weekend</span>
          {raced.length ? (
            <span>
              Results:{' '}
              <a href="https://github.com/f1db/f1db" target="_blank" rel="noopener">F1DB</a>, CC BY 4.0
            </span>
          ) : null}
        </p>
      </section>
    </div>
  )
}
