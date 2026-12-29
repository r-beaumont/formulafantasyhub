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

/** The Spotify logo, for the podcast. Takes the colour of the icons around it. */
export const PodcastIcon = ({ size = 19 }: { size?: number }) => (
  <svg className="spfy" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path fillRule="evenodd" d="M11.31 22.98C9.49 22.87 7.73 22.32 6.29 21.41C1.79 18.59 -0.09 13.29 1.63 8.31C2.29 6.40 3.58 4.63 5.30 3.28C7.67 1.42 10.79 0.65 13.83 1.15C17.31 1.74 20.27 3.94 21.88 7.15C22.98 9.34 23.30 12.17 22.70 14.57C22.20 16.61 21.21 18.36 19.73 19.81C17.44 22.07 14.52 23.16 11.31 22.98zM16.78 17.12C17.19 16.89 17.26 16.35 16.93 16.02C16.81 15.91 16.42 15.68 15.87 15.41C13.46 14.22 10.60 13.91 7.23 14.48C6.27 14.64 5.97 14.73 5.80 14.90C5.54 15.16 5.54 15.59 5.80 15.85C6.01 16.07 6.20 16.09 6.91 15.94C8.28 15.67 9.39 15.56 10.49 15.59C12.63 15.64 14.12 16.02 15.76 16.91C16.36 17.23 16.51 17.26 16.78 17.12zM18.03 14.19C18.62 13.91 18.70 13.15 18.18 12.75C17.13 11.95 14.66 11.08 12.58 10.78C10.29 10.45 7.45 10.64 5.81 11.22C4.99 11.51 4.91 12.48 5.67 12.84C5.89 12.94 6.01 12.93 6.61 12.78C8.57 12.29 10.50 12.21 12.61 12.54C14.19 12.78 15.86 13.36 17.10 14.09C17.44 14.29 17.74 14.32 18.03 14.19zM19.26 10.86C19.90 10.69 20.25 10.02 19.99 9.48C19.82 9.11 19.38 8.81 18.32 8.34C16.49 7.54 14.73 7.12 12.15 6.88C11.57 6.83 9.25 6.83 8.66 6.88C7.15 7.02 5.49 7.33 4.97 7.57C4.28 7.90 4.21 8.91 4.84 9.33C5.16 9.55 5.40 9.56 6.05 9.40C9.52 8.53 13.80 8.77 16.99 10.02C17.22 10.11 17.65 10.31 18.02 10.50C18.83 10.91 18.94 10.94 19.26 10.86z" />
  </svg>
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
