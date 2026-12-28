/**
 * The circuit outline, drawn into the design's 400 x 260 viewBox.
 *
 * `pulse` adds the looping highlight the race rail uses; the Race Hub's
 * glowing draw-on line is `NeonTrack` below, which the stylesheet animates.
 */
import type { CircuitMap } from '@/lib/season2027'

export function Track({
  map,
  width = 3,
  pulse,
  start = true,
  className,
}: {
  map: CircuitMap
  width?: number
  /** Colour of the looping pulse, or nothing for a plain outline. */
  pulse?: string
  /** Show the start/finish marker. */
  start?: boolean
  className?: string
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 400 260"
      role="img"
      aria-label={`${map.name} layout`}
      fill="none"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d={map.d} stroke="var(--track)" strokeWidth={width} vectorEffect="non-scaling-stroke" />
      {pulse ? (
        <path
          className="trk-pulse"
          d={map.d}
          pathLength={1000}
          stroke={pulse}
          strokeWidth={width + 1.5}
          vectorEffect="non-scaling-stroke"
        />
      ) : null}
      {start ? (
        <circle
          cx={map.start[0]}
          cy={map.start[1]}
          r={5}
          fill={pulse || '#E8002D'}
          stroke="var(--track)"
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
        />
      ) : null}
    </svg>
  )
}

/**
 * The Race Hub map: a grey base line with the red line drawing around it once
 * over 2.2 seconds, then staying lit. `app/site-2027.css` owns the animation
 * and shows it fully drawn when reduced motion is on. The caller gives the
 * element a key per round so React remounts it and the draw starts again.
 */
export function NeonTrack({ map }: { map: CircuitMap }) {
  return (
    <svg
      viewBox="0 0 400 260"
      role="img"
      aria-label={`${map.name} layout`}
      fill="none"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path className="nb" d={map.d} />
      <path className="nt0" d={map.d} pathLength={1000} />
      <circle cx={map.start[0]} cy={map.start[1]} r={5} fill="#fff" stroke="#E8002D" strokeWidth={2} />
    </svg>
  )
}
