'use client'

import type { HubRound } from '@/lib/racehub2027'

/** Each compound's ring colour and the colour of the code written on it. */
const TYRE: Record<string, [string, string]> = {
  Hard: ['#E9EDF1', '#0B0F14'],
  Medium: ['#FFD700', '#0B0F14'],
  Soft: ['#E8002D', '#fff'],
  Intermediate: ['#43B02A', '#0B0F14'],
  Wet: ['#0067AD', '#fff'],
}

const DOWNFORCE = ['Low', 'Medium / Low', 'Medium', 'Medium / High', 'High']

/** 1st, 2nd, 3rd, 4th. */
function nth(n: number): string {
  const rest = n % 100
  if (rest > 10 && rest < 21) return `${n}th`
  return n + (['th', 'st', 'nd', 'rd'][n % 10] || 'th')
}

/**
 * Set-up, tyres and strategy from the most recent race at this circuit.
 * Rounds with no entry in `pitwall.json` show the empty state instead.
 */
export default function PitwallTab({ round }: { round: HubRound }) {
  const p = round.pw
  if (!p) {
    return (
      <div className="empty">
        <b>No recent race at this circuit</b>
        Formula 1 last raced here in {round.o?.lastWinner?.year ?? 'an earlier season'}, so there is
        no recent set-up, tyre or strategy data. This page fills in after the {round.full}.
      </div>
    )
  }

  const a = p.aero
  /** Where a figure ranked across its season, where the lap was a dry one. */
  const rank = (key: 'avg' | 'top' | 'min' | 'ft', word: string): string => {
    const r = a[`${key}R` as 'avgR' | 'topR' | 'minR' | 'ftR']
    if (p.wetq || !r) return ''
    if (r === 1) return `${word} of ${p.yr}`
    if (r === 22) return `${word === 'fastest' ? 'slowest' : word} of ${p.yr}`
    if (r <= 11) return `${nth(r)} ${word} of 22`
    return ''
  }

  const metrics: [string, string, string][] = [
    ['Average speed', `${Math.round(a.avg)} km/h`, rank('avg', 'fastest')],
    ['Top speed', `${Math.round(a.top)} km/h`, rank('top', 'fastest')],
    ['Full throttle', `${Math.round(a.ft)}%`, 'of the lap'],
    ['Slowest corner', `${Math.round(a.min)} km/h`, a.minR === 22 ? `slowest of ${p.yr}` : ''],
  ]

  return (
    <>
      <p className="note">
        Everything here comes from the {p.yr} {p.full}: {p.ctx}.
        {p.yr === 2025
          ? ' Formula 1 did not race at this circuit in 2026, so these figures are from the previous generation of cars.'
          : ''}{' '}
        Use it as a guide until Pirelli confirm the 2027 tyres.
      </p>

      <section className="sec" style={{ paddingTop: '36px' }}>
        <div className="sh"><h2>Aerodynamic setup</h2></div>
        <div className="df">
          <div className="steps">
            {DOWNFORCE.map((label, i) => (
              <span key={label} className={i + 1 === p.lv ? 'on' : undefined}>
                <i style={{ '--h': 20 + i * 15 } as React.CSSProperties} />
                <b>{label}</b>
              </span>
            ))}
          </div>
          <div>
            <h3 className="h3">{p.name} downforce</h3>
            <p className="lede">{p.note}</p>
          </div>
        </div>

        <div className="mts">
          <p>{a.pole}&rsquo;s {p.yr} pole lap, {a.time}{p.wetq ? ', on a wet track' : ''}</p>
          <dl>
            {metrics.map(([k, v, note]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd className="num">{v}</dd>
                <dd className="n">{note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="sec">
        <div className="sh">
          <div>
            <h2>Tyre compounds</h2>
            <p>Pirelli&rsquo;s {p.yr} selection for this race, and how much each tyre was used.</p>
          </div>
        </div>
        <div className="ty">
          {p.compounds.map(c => (
            <div
              key={c.name}
              style={{ '--c': c.name === 'Hard' ? 'var(--muted)' : TYRE[c.name][0] } as React.CSSProperties}
            >
              <svg width="58" height="58" viewBox="0 0 58 58" aria-hidden="true">
                <circle cx="29" cy="29" r="26" fill="#0B0F14" stroke="#2A333D" strokeWidth="2" />
                <circle
                  cx="29" cy="29" r="20" fill="none"
                  stroke={TYRE[c.name][0]} strokeWidth="5" strokeDasharray="50 13" strokeDashoffset="-6"
                />
                <text
                  x="29" y="34" textAnchor="middle"
                  fontFamily="var(--font-archivo)" fontWeight="800" fontSize="15" fill="#fff"
                >{c.code}</text>
              </svg>
              <h3>{c.name}</h3>
              <small>Compound {c.code}</small>
              <div className="us">
                <b><i style={{ width: `${c.pct}%` }} /></b>
                <span className="num">{c.pct}%</span>
              </div>
              <p>
                {c.long
                  ? `${c.pct ? `${c.pct}% of race laps.` : 'Barely used.'} Longest stint: ${c.long[0]} lap${c.long[0] > 1 ? 's' : ''}, ${c.long[1]}.${
                      c.start ? ` ${c.start} driver${c.start > 1 ? 's' : ''} started on it.` : ' Nobody started on it.'
                    }`
                  : 'Nobody used it in the race.'}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="sh">
          <div>
            <h2>Expected race strategies</h2>
            <p>What worked in {p.yr}, from every finisher&rsquo;s tyre stints.</p>
          </div>
        </div>
        {p.strategies.map(s => (
          <article className="str" key={s.name + s.label}>
            <h3>{s.name}<span>{s.label}</span></h3>
            <div className="stint">
              {s.st.map(([tyre, from, to], i) => {
                const laps = to - from + 1
                return (
                  <span
                    key={i}
                    style={{ '--c': TYRE[tyre][0], '--k': TYRE[tyre][1], '--l': laps } as React.CSSProperties}
                    title={`${tyre}, laps ${from} to ${to}`}
                  >
                    {laps > 5 ? tyre : ''}
                    <em style={{ fontStyle: 'normal', fontWeight: 500 }}>
                      {laps > 9 ? `Laps ${from} to ${to}` : ''}
                    </em>
                  </span>
                )
              })}
            </div>
            <p>{s.note}</p>
          </article>
        ))}
        <p className="lede" style={{ fontSize: '14px' }}>
          Lap data:{' '}
          <a className="more" href={`https://github.com/TracingInsights/${p.yr}`} target="_blank" rel="noopener">TracingInsights</a>.
          Results:{' '}
          <a className="more" href="https://github.com/f1db/f1db" target="_blank" rel="noopener">F1DB</a>.
        </p>
      </section>
    </>
  )
}
