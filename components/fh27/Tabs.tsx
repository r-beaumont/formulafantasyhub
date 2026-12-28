'use client'

/**
 * The design's segmented tab group: `<div class="tabs">` with one pressed
 * button. Every page in the 2027 design uses the same control, so the markup
 * and the aria wiring live here once.
 */
export default function Tabs27<T extends string>({
  label, value, items, onSelect,
}: {
  /** Describes the group for screen readers, e.g. "Filter rounds". */
  label: string
  value: T
  /** `[value, label]` pairs, in the order the design lists them. */
  items: readonly (readonly [T, React.ReactNode])[]
  onSelect: (value: T) => void
}) {
  return (
    <div className="tabs" role="group" aria-label={label}>
      {items.map(([v, text]) => (
        <button key={v} type="button" aria-pressed={v === value} onClick={() => onSelect(v)}>
          {text}
        </button>
      ))}
    </div>
  )
}
