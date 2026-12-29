'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { NAV_2027, SPOTIFY_URL, YOUTUBE_URL, X_URL } from './nav'
import { Flag27, MoonIcon, PodcastIcon, SunIcon, XIcon, YouTubeIcon } from './icons'

export interface TickerItem {
  /** The small grey label, e.g. "Round 1". */
  label: string
  /** The bold value, e.g. "Bahrain". */
  value: string
  /** Flag code shown before the value, if any. */
  flag?: string
  /** The grey detail after the value, e.g. "12 to 14 March 2027". */
  detail?: string
}

export interface HeaderProps {
  nextRace: {
    round: number
    full: string
    flag: string
    /** "12 to 14 March", already formatted on the server. */
    dates: string
    /** The same range with the year, for the link's label. */
    datesLong: string
  }
  ticker: TickerItem[]
}

export default function SiteHeader({ nextRace, ticker }: HeaderProps) {
  const pathname = usePathname()
  const headerRef = useRef<HTMLElement>(null)
  const navRef = useRef<HTMLUListElement>(null)

  // The header shrinks once the page has scrolled, and grows back near the
  // top. The two thresholds stop it flickering at the hand-over point.
  useEffect(() => {
    const el = headerRef.current
    if (!el) return
    const onScroll = () => {
      const y = window.scrollY
      el.classList.toggle('sm', el.classList.contains('sm') ? y > 10 : y > 50)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // On a phone the nav scrolls sideways, so bring the current page into view.
  useEffect(() => {
    const ul = navRef.current
    const current = ul?.querySelector<HTMLElement>('[aria-current]')
    if (ul && current) ul.scrollLeft = Math.max(0, current.offsetLeft - 90)
  }, [pathname])

  const toggleTheme = () => {
    const root = document.documentElement
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light'
    root.setAttribute('data-theme', next)
    try { localStorage.setItem('theme', next) } catch { /* private browsing */ }
  }

  const isCurrent = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/')

  const tickerRun = (copy: number) =>
    ticker.map((t, i) => (
      <span key={`${copy}-${i}`} aria-hidden={copy > 0 ? true : undefined}>
        {t.label}{' '}
        <b>{t.flag ? <Flag27 code={t.flag} height={12} /> : null}{t.value}</b>
        {t.detail ? ' ' + t.detail : ''}
      </span>
    ))

  return (
    <header className="top-h" id="hdr" ref={headerRef}>
      <div className="hin">
        <div className="mast">
          <div className="w" id="mast">
            <Link
              className="nx"
              href={`/race-hub?round=${nextRace.round}`}
              aria-label={`Next race: ${nextRace.full}, ${nextRace.datesLong}`}
            >
              <Flag27 code={nextRace.flag} height={22} />
              <span>
                <b>{nextRace.full}</b>
                {nextRace.dates}
              </span>
            </Link>

            <Link className="brand" href="/">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.png" alt="" width={50} height={50} />
              <span>FORMULA <b>HUB</b></span>
            </Link>

            <div className="r">
              <a href={YOUTUBE_URL} target="_blank" rel="noopener" aria-label="YouTube"><YouTubeIcon /></a>
              <a href={SPOTIFY_URL} target="_blank" rel="noopener" aria-label="Podcast on Spotify" title="Podcast on Spotify"><PodcastIcon /></a>
              <a href={X_URL} target="_blank" rel="noopener" aria-label="X"><XIcon /></a>
              <button
                className="theme"
                type="button"
                onClick={toggleTheme}
                aria-label="Switch between dark and light mode"
              >
                {/* Both icons are rendered and the stylesheet shows the one
                    that matches the theme, so the server and the browser
                    always agree on the markup. */}
                <span className="ic-moon"><MoonIcon /></span>
                <span className="ic-sun"><SunIcon /></span>
              </button>
            </div>
          </div>
        </div>

        <nav className="nav" aria-label="Main">
          <div className="w">
            <ul id="nav" ref={navRef}>
              {NAV_2027.map(n => (
                <li key={n.href}>
                  <Link href={n.href} aria-current={isCurrent(n.href) ? 'page' : undefined}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="tick" id="tick" role="region" aria-label="Season ticker">
          {/* The rail is four copies of the same set: the roll animation moves
              it half its width, so the loop is seamless. */}
          <div>{[0, 1, 2, 3].map(tickerRun)}</div>
        </div>
      </div>
    </header>
  )
}
