/** The 2027 frame icons, traced from design/2027/source/shared.js. */
import type { ReactNode } from 'react'

function Icon({ size, width = 2, children }: { size: number; width?: number; children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={width} aria-hidden="true">
      {children}
    </svg>
  )
}

export const YouTubeIcon = ({ size = 20 }: { size?: number }) => (
  <Icon size={size}>
    <path fill="currentColor" stroke="none" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .6 12a31 31 0 0 0 .4 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-4.8 31 31 0 0 0-.4-4.8zM9.7 15.1V8.9l5.8 3.1z" />
  </Icon>
)

export const XIcon = ({ size = 16 }: { size?: number }) => (
  <Icon size={size}>
    <path fill="currentColor" stroke="none" d="M18.9 2H22l-7.3 8.3L23 22h-6.6l-5.1-6.7L5.4 22H2.3l7.8-8.9L2 2h6.7l4.6 6.1zM17.7 20h1.8L7.4 4H5.5z" />
  </Icon>
)

/** Marks a link that leaves the site. */
export const OutIcon = ({ size = 15 }: { size?: number }) => (
  <Icon size={size}>
    <path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6" />
  </Icon>
)

/** A microphone, for the podcast on Spotify. */
export const PodcastIcon = ({ size = 19 }: { size?: number }) => (
  <Icon size={size}>
    <rect fill="currentColor" stroke="none" x="8" y="2" width="8" height="12.5" rx="4" />
    <path d="M4.5 11a7.5 7.5 0 0 0 15 0M12 18.5V22M8.5 22h7" />
  </Icon>
)

export const MoonIcon = ({ size = 19 }: { size?: number }) => (
  <Icon size={size} width={1.8}>
    <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z" />
  </Icon>
)

export const SunIcon = ({ size = 19 }: { size?: number }) => (
  <Icon size={size} width={1.8}>
    <circle cx="12" cy="12" r="4.2" />
    <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
  </Icon>
)

/**
 * A country flag. The 2027 design pairs its own `.flag` rules with the
 * flag-icons background image, exactly as the wireframe does.
 */
export function Flag27({ code, height = 14 }: { code: string; height?: number }) {
  return (
    <i
      className={`flag fi-${code}`}
      style={{ width: `${Math.round(height * 1.34)}px`, height: `${height}px` }}
      aria-hidden="true"
    />
  )
}
