import type { Metadata } from 'next'
import Videos2027 from '@/components/videos2027/Videos2027'

export const metadata: Metadata = {
  title: 'F1 Fantasy Videos & Analysis 2027 | Formula Hub',
  description: 'F1 Fantasy video analysis, race breakdowns and strategy guides for the 2027 season from Rob Beaumont, official F1 Fantasy columnist for formula1.com.',
  alternates: { canonical: 'https://formulahub.live/videos' },
  openGraph: {
    title: 'F1 Fantasy Videos & Analysis 2027',
    description: 'F1 Fantasy video analysis, race breakdowns and strategy guides for the 2027 season.',
    url: 'https://formulahub.live/videos',
    siteName: 'Formula Hub',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@F_FantasyHub',
    creator: '@F_FantasyHub',
    description: 'F1 Fantasy video analysis, race breakdowns and strategy guides for the 2027 season.',
  },
}

export default function VideosPage() {
  return (
    <main>
      <Videos2027 />
    </main>
  )
}
