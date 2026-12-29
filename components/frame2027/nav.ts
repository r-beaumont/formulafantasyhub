/** The 2027 navigation, in the order the design fixes it. */
export const NAV_2027: { label: string; href: string }[] = [
  { label: 'Home', href: '/' },
  { label: 'Race Hub', href: '/race-hub' },
  { label: 'Calendar', href: '/calendar' },
  { label: 'F1 Fantasy', href: '/f1-fantasy' },
  { label: 'Standings', href: '/standings' },
  { label: 'News', href: '/news' },
  { label: 'Videos', href: '/videos' },
  { label: 'About', href: '/about' },
]

export const YOUTUBE_URL = 'https://www.youtube.com/@formulafantasyhub'
export const X_URL = 'https://x.com/F_FantasyHub'
export const SPOTIFY_URL = 'https://open.spotify.com/show/7GAT50dC93nAoZhIVs8mRF'

/**
 * The footer note. The year is the current one, so it reads 2027 from the
 * first of January without anyone having to edit it.
 */
export function footerNote(year: number = new Date().getUTCFullYear()): string {
  return `\u00A9 ${year} Formula Hub. Formula Hub is an independent website and is not affiliated with, endorsed by, or connected to Formula 1, the FIA, or any F1 team or driver. Formula 1, F1, and related marks are trademarks of Formula One Licensing B.V. F1 Fantasy is operated by Formula One Digital Media Limited. All race data is provided for informational purposes only.`
}
