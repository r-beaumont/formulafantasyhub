import type { Chip2027 } from '@/lib/season2027'

/**
 * The six chips. "Once activated" belongs to the intro paragraph only, never
 * inside a chip box, and no box carries a sprint pick label.
 */
export default function ChipOverview({ chips }: { chips: Chip2027[] }) {
  return (
    <>
      <p className="lede" style={{ fontSize: '18px', marginBottom: '30px' }}>
        Each manager receives one of each chip per season. Chips cannot be used simultaneously.
        Once activated, a chip cannot be reversed, so think strategically before you use it.
      </p>
      <div className="chp">
        {chips.map(c => (
          <article key={c.name} style={{ '--c': c.accent } as React.CSSProperties}>
            <h3>{c.name}</h3>
            <dl>
              {([['What', c.what], ['Who', c.who], ['When', c.when]] as const).map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </>
  )
}
