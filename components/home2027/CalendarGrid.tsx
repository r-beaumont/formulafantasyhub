import Link from 'next/link'
import { Flag27 } from '@/components/frame2027/icons'
import { Track } from '@/components/fh27/Track'
import type { CircuitMap } from '@/lib/season2027'

export interface CalendarTile27 {
  round: number
  full: string
  circuit: string
  flag: string
  /** "12\u201314 Mar". */
  dates: string
  sprint: boolean
  map: CircuitMap
}

/** The 24 rounds of 2027, three columns of eight. */
export default function CalendarGrid({
  rounds, nextRound, sprintCount,
}: {
  rounds: CalendarTile27[]
  nextRound: number
  sprintCount: number
}) {
  const complete = nextRound - 1
  return (
    <section className="cal">
      <div className="w" id="cal">
        <div className="sh">
          <div>
            <h2>2027 season</h2>
            <p>
              24 rounds, {sprintCount} sprint weekends.
              {complete > 0 ? ` ${complete} complete.` : ''}
            </p>
          </div>
          <Link className="more" href="/calendar">Full calendar</Link>
        </div>
        <div className="cg">
          {rounds.map(x => {
            const done = x.round < nextRound
            return (
              <Link
                key={x.round}
                href={`/race-hub?round=${x.round}`}
                className={x.round === nextRound ? 'cur' : done ? 'done-r' : undefined}
              >
                <span className="num">{x.round}</span>
                <Flag27 code={x.flag} height={19} />
                <span>
                  <b>{x.full}</b>
                  <small>{x.circuit}</small>
                </span>
                <span className="dt">
                  {x.dates}
                  {done ? <em>Completed</em> : x.sprint ? <span className="sp">Sprint</span> : null}
                </span>
                <Track map={x.map} width={1.8} start={false} />
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
