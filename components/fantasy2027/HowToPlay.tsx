import type { ScoringTable } from '@/lib/season2027'

/** Minus signs are typeset, never a hyphen. */
const sign = (n: number) => String(n).replace('-', '\u2212')

/**
 * One points cell. `signed` adds a plus in front of a gain, as the per
 * position and per overtake rows need; an undefined value is a dash.
 */
function Pts({ value, signed }: { value?: number; signed?: boolean }) {
  if (value === undefined) return <td className="num z">&ndash;</td>
  const tone = value > 0 ? (signed ? 'g' : '') : value < 0 ? 'r' : 'z'
  return <td className={`num ${tone}`}>{signed && value > 0 ? '+' : ''}{sign(value)}</td>
}

const KEY_FIGURES: [string, string, string][] = [
  ['5', 'Drivers', '#00A8FF'],
  ['2', 'Constructors', '#FFB800'],
  ['1', '2x Boost Driver', '#E8002D'],
  ['$100M', 'Budget', '#00D47E'],
]

/** The rows of the "Everything else" table: the label shown, and its data key. */
const EXTRAS: [string, string][] = [
  ['Each position gained', 'Positions Gained (per position)'],
  ['Each position lost', 'Positions Lost (per position)'],
  ['Each overtake made', 'Overtakes Made (per overtake)'],
  ['Fastest lap', 'Fastest Lap'],
  ['Driver of the Day', 'Driver of the Day (driver only)'],
  ['DNF, DSQ or not classified', 'DNF / DSQ / Not Classified'],
]

const PLACES = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th']

/** A list of `[label, points]` rows under its own heading. */
function Block({ title, rows }: { title: string; rows: [string, number][] }) {
  return (
    <div>
      <h3 className="h3">{title}</h3>
      <div style={{ height: '12px' }} />
      <table className="pt3">
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label}>
              <td>{label}</td>
              <Pts value={value} signed />
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** How to Play: the squad, the scoring tables and the scoring notes. */
export default function HowToPlay({ tables, notes }: { tables: ScoringTable[]; notes: string[] }) {
  const table = (start: string) => tables.find(t => t.t.startsWith(start))?.r ?? []
  const qual = table('Driver Scoring \u2014 Qualifying')
  const sprint = table('Driver Scoring \u2014 Sprint')
  const race = table('Driver Scoring \u2014 Race')
  const value = (rows: [string, number][], key: string) => rows.find(r => r[0] === key)?.[1]

  // The data names the no-points band, e.g. "11th-20th Place", so the row
  // tracks the official table rather than being written out here.
  const band = qual.find(r => /^\d+\w+[\u2013-]\d+\w+ Place$/.test(r[0]))
  const bandLabel = band
    ? band[0].replace(' Place', '').replace(/[\u2013-]/, ' to ')
    : '11th and below'
  // The last row of the qualifying table is its penalty.
  const qualPenalty = qual[qual.length - 1]?.[1]

  return (
    <>
      <p className="lede" style={{ fontSize: '18px' }}>
        Each week you select 5 drivers and 2 constructors within a budget. Points are scored on
        race performance across Qualifying, the Sprint (at sprint weekends) and the main Grand Prix.
      </p>

      <div className="keyf">
        {KEY_FIGURES.map(([big, small, colour]) => (
          <div key={small} style={{ '--c': colour } as React.CSSProperties}>
            <b>{big}</b>
            <span>{small}</span>
          </div>
        ))}
      </div>

      <section className="sec">
        <div className="sh">
          <div>
            <h2>Driver scoring</h2>
            <p>Points for finishing position on the left, everything else on the right.</p>
          </div>
        </div>
        <div className="sg">
          <table className="pt3">
            <thead>
              <tr>
                <th>Position</th>
                <th>Qualifying</th>
                <th>Sprint</th>
                <th>Race</th>
              </tr>
            </thead>
            <tbody>
              {PLACES.map((place, i) => (
                <tr key={place}>
                  <td>{place}</td>
                  <Pts value={qual[i]?.[1]} />
                  <Pts value={value(sprint, `${place} Place`) ?? 0} />
                  <Pts value={value(race, `${place} Place`)} />
                </tr>
              ))}
              <tr>
                <td>{bandLabel}</td>
                <Pts value={0} />
                <Pts value={0} />
                <Pts value={0} />
              </tr>
            </tbody>
          </table>

          <table className="pt3">
            <thead>
              <tr>
                <th>Everything else</th>
                <th>Qualifying</th>
                <th>Sprint</th>
                <th>Race</th>
              </tr>
            </thead>
            <tbody>
              {EXTRAS.map(([label, key]) => (
                <tr key={label}>
                  <td>{label}</td>
                  <Pts />
                  <Pts value={value(sprint, key)} signed />
                  <Pts value={value(race, key)} signed />
                </tr>
              ))}
              <tr>
                <td>Not classified, DSQ or no time set in Qualifying</td>
                <Pts value={qualPenalty} signed />
                <Pts />
                <Pts />
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="sec">
        <div className="sh">
          <div>
            <h2>Constructor scoring</h2>
            <p>
              Constructors score the combined total of both drivers, plus the bonuses and
              penalties below. Driver of the Day is excluded.
            </p>
          </div>
        </div>
        <div className="sg">
          <Block title="Qualifying" rows={table('Constructor Scoring \u2014 Qualifying')} />
          <Block title="Race" rows={table('Constructor Scoring \u2014 Race')} />
        </div>
        <div className="sg" style={{ marginTop: '34px' }}>
          <Block title="Sprint" rows={table('Constructor Scoring \u2014 Sprint')} />
          <Block title="Transfers" rows={table('Transfers')} />
        </div>
      </section>

      <section className="sec">
        <div className="sh"><h2>Notes</h2></div>
        <ul className="notes" style={{ maxWidth: '900px' }}>
          {notes.map(n => <li key={n}>{n}</li>)}
        </ul>
      </section>
    </>
  )
}
