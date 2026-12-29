/**
 * Reading the Race Hub's `?round=` and `?tab=`.
 *
 * This is a plain module, not a client one, so the server page can call it
 * while the browser uses the same rules after Back or Forward.
 */
export type HubTab = 'overview' | 'info' | 'weather' | 'pitwall'

export const HUB_TABS: [HubTab, string][] = [
  ['overview', 'Overview'],
  ['info', 'Race Info'],
  ['weather', 'Weather'],
  ['pitwall', 'Pitwall'],
]

/** `?tab=` values the page accepts, the older `race-info` spelling included. */
export function readTab(value: string | null | undefined): HubTab {
  if (value === 'race-info') return 'info'
  return HUB_TABS.some(([v]) => v === value) ? (value as HubTab) : 'overview'
}

/** `?round=` as a round of 2027, or the given fallback. */
export function readRound(value: string | null | undefined, fallback: number): number {
  const n = Number(value)
  return Number.isInteger(n) && n >= 1 && n <= 24 ? n : fallback
}
