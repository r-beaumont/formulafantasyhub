import Link from 'next/link'
import { footerNote, NAV_2027, SPOTIFY_URL, X_URL, YOUTUBE_URL } from './nav'

export default function SiteFooter() {
  return (
    <footer>
      <div className="w" id="foot">
        <Link className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="" width={30} height={30} />
          <span>FORMULA <b>HUB</b></span>
        </Link>
        <ul>
          {NAV_2027.slice(1).map(n => (
            <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
          ))}
          <li><a href={YOUTUBE_URL} target="_blank" rel="noopener">YouTube</a></li>
          <li><a href={SPOTIFY_URL} target="_blank" rel="noopener">Spotify</a></li>
          <li><a href={X_URL} target="_blank" rel="noopener">X / Twitter</a></li>
        </ul>
        <p>{footerNote()}</p>
      </div>
    </footer>
  )
}
