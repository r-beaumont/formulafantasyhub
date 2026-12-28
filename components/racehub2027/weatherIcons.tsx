/** The weather glyphs of the design, and the WMO codes each one covers. */
const PATHS: Record<string, React.ReactNode> = {
  cloud: <path d="M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.1 11 3.6 3.6 0 0 0 7 18z" />,
  rain: <path d="M7 14h10a3.6 3.6 0 0 0 .5-7.1A5.6 5.6 0 0 0 6.7 8 3.1 3.1 0 0 0 7 14zM8 17l-1 3M12.5 17l-1 3M17 17l-1 3" />,
  storm: <path d="M7 14h10a3.6 3.6 0 0 0 .5-7.1A5.6 5.6 0 0 0 6.7 8 3.1 3.1 0 0 0 7 14zM13 14l-3 4h3l-2 4" />,
  fog: <path d="M4 8h16M6 12h12M4 16h16" />,
  snow: <path d="M12 3v18M4.5 7.5l15 9M19.5 7.5l-15 9" />,
  part: (
    <>
      <circle cx="9" cy="9" r="3.4" />
      <path d="M9 2.5V4M2.5 9H4M4.6 4.6l1 1M13.4 4.6l-1 1M9 19h8.5a3.3 3.3 0 0 0 .4-6.6A5 5 0 0 0 9.4 13 3 3 0 0 0 9 19z" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
    </>
  ),
}

/** A WMO weather code, as an icon name and a description. */
export function weatherFor(code: number): [string, string] {
  if (code === 0) return ['sun', 'Clear']
  if (code <= 2) return ['part', 'Partly cloudy']
  if (code === 3) return ['cloud', 'Cloudy']
  if (code <= 48) return ['fog', 'Fog']
  if (code <= 67) return ['rain', 'Rain']
  if (code <= 77) return ['snow', 'Snow']
  if (code <= 82) return ['rain', 'Showers']
  if (code <= 86) return ['snow', 'Snow']
  return ['storm', 'Storms']
}

export function WeatherIcon({ name, label, size = 38 }: { name: string; label: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      role="img"
      aria-label={label}
    >
      {PATHS[name]}
    </svg>
  )
}
