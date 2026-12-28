import type { Metadata } from 'next'
import News2027, { type NewsStory } from '@/components/news2027/News2027'
import { articles } from '@/lib/articles'
import { thumbPath } from '@/lib/articles2027'

// Rebuild hourly for freshness parity with Home, Race Hub and Calendar.
export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Latest News — F1 & F1 Fantasy Analysis | Formula Hub',
  description: 'F1 and F1 Fantasy news, analysis and insights from Rob Beaumont — official F1 Fantasy columnist for formula1.com.',
  alternates: { canonical: 'https://formulahub.live/news' },
  openGraph: {
    title: 'Latest News — F1 & F1 Fantasy Analysis',
    description: 'F1 and F1 Fantasy news, analysis and insights from Rob Beaumont.',
    url: 'https://formulahub.live/news',
    siteName: 'Formula Hub',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@F_FantasyHub',
    creator: '@F_FantasyHub',
    description: 'F1 and F1 Fantasy news, analysis and insights from Rob Beaumont.',
  },
}

export default function NewsPage() {
  // Only what a card shows: the article bodies and the circuit outlines stay
  // on the server.
  const stories: NewsStory[] = articles.map(a => ({
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt,
    date: a.date,
    readTime: a.readTime,
    articleType: a.articleType,
    category: a.category,
    icon: a.thumbnailIcon,
    image: thumbPath(a.thumbnailImage),
  }))

  return (
    <main>
      <News2027 stories={stories} />
    </main>
  )
}
