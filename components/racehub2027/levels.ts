/** The three risk levels the Race Hub colours its bars and labels with. */
export const RANK: Record<string, [string, string]> = {
  LOW: ['Low', 'var(--green)'],
  MEDIUM: ['Medium', 'var(--amber)'],
  HIGH: ['High', 'var(--redtext)'],
}

/** Average DNFs per race, as a level. */
export function dnfLevel(v: number): string {
  return v >= 3 ? 'HIGH' : v >= 1.5 ? 'MEDIUM' : 'LOW'
}
