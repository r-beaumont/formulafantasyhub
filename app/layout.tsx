import type { Metadata, Viewport } from 'next'
import { Archivo, DM_Sans } from 'next/font/google'
import './globals.css'
import './site-2027.css'
import 'flag-icons/css/flag-icons.min.css'
import { TickerDataProvider } from '@/components/RaceTicker'
import { getTickerData } from '@/lib/tickerData'
import Frame2027 from '@/components/frame2027/Frame2027'

// The 2027 design sets headings with Archivo condensed, so the width axis has
// to come down with the font, not just the weight.
const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  weight: 'variable',
  display: 'swap',
  variable: '--font-archivo',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: 'variable',
  display: 'swap',
  variable: '--font-dm-sans',
})

// The header, nav and ticker are rendered here for every page, so pages that
// set no revalidate of their own would freeze the current race at build time.
// An hourly revalidate keeps the shared frame in step with the season.
export const revalidate = 3600

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL('https://formulahub.live'),
  manifest: '/manifest.json',
  title: 'Formula Hub',
  description: 'F1 race data, championship standings and F1 Fantasy strategy from Rob Beaumont — official Formula 1 Fantasy columnist.',
  alternates: { canonical: 'https://formulahub.live' },
  openGraph: {
    title: 'Formula Hub',
    description: 'F1 race data, championship standings and F1 Fantasy strategy from Rob Beaumont.',
    url: 'https://formulahub.live',
    siteName: 'Formula Hub',
    type: 'website',
    images: [
      {
        url: 'https://formulahub.live/og/default',
        width: 1200,
        height: 630,
        alt: 'Formula Hub',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@F_FantasyHub',
    creator: '@F_FantasyHub',
    title: 'Formula Hub',
    description: 'F1 race data, championship standings and F1 Fantasy strategy from Rob Beaumont.',
    images: ['https://formulahub.live/og/default'],
  },
  icons: {
    // The number on the end makes browsers fetch the new logo instead of a saved copy.
    icon: [
      { url: '/favicon-16.png?v=2027-2', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32.png?v=2027-2', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.png?v=2027-2', sizes: '96x96', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png?v=2027-2',
  },
  verification: {
    google: 'SYADByLJyBhRA4RfYWdOW3ntNwDjkPEFPSQD1T2Hnys',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Formula Hub',
  url: 'https://formulahub.live',
  description: 'F1 race data, championship standings and fantasy strategy from Rob Beaumont',
  author: {
    '@type': 'Person',
    name: 'Rob Beaumont',
    url: 'https://formulahub.live',
  },
  publisher: {
    '@type': 'Organization',
    name: 'Formula Hub',
    url: 'https://formulahub.live',
  },
  potentialAction: {
    '@type': 'SearchAction',
    target: 'https://formulahub.live/race-hub',
    'query-input': 'required name=search_term_string',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet" />
        <meta name="theme-color" content="#080C10" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-title" content="Formula Hub" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.getItem('theme')==='light'){document.documentElement.setAttribute('data-theme','light')}}catch(e){}` }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <TickerDataProvider data={getTickerData()}>
          <Frame2027>{children}</Frame2027>
        </TickerDataProvider>
      </body>
    </html>
  )
}
