import type { MetadataRoute } from 'next'
import { articles } from '@/lib/articles'

const BASE = 'https://formulahub.live'

/** The pages in the navigation, then every published article. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const pages: [string, MetadataRoute.Sitemap[number]['changeFrequency'], number][] = [
    ['', 'daily', 1],
    ['/race-hub', 'daily', 0.9],
    ['/calendar', 'weekly', 0.9],
    ['/standings', 'weekly', 0.9],
    ['/f1-fantasy', 'weekly', 0.8],
    ['/news', 'weekly', 0.8],
    ['/videos', 'weekly', 0.7],
    ['/about', 'monthly', 0.6],
    ['/subscribe', 'monthly', 0.6],
  ]

  return [
    ...pages.map(([path, changeFrequency, priority]) => ({
      url: `${BASE}${path}`,
      lastModified: now,
      changeFrequency,
      priority,
    })),
    ...articles.map(a => ({
      url: `${BASE}/news/${a.slug}`,
      lastModified: new Date(a.date),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}
