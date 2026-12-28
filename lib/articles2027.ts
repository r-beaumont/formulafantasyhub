/**
 * Turns `lib/articles.ts` into what the 2027 design's story cards need.
 *
 * `lib/articles.ts` is Rob's copy and is never edited, so the split between
 * the red kicker and the headline, the circuit outline and the thumbnail path
 * are all worked out here instead.
 */
import { articles, type Article } from './articles'
import { CIRCUIT_MAPS } from './circuitMaps'
import { getPastSeason, type CircuitMap } from './season2027'
import type { HomeArticle } from '@/components/home2027/LeadStory'

/** The optimised copies of Rob's thumbnails, in /public/2027. */
const THUMBS: Record<string, string> = {
  'race-preview': '/2027/thumbnail-race-preview.webp',
  'what-we-learned': '/2027/thumbnail-what-we-learned.webp',
  'upgrades-preview': '/2027/thumbnail-upgrades-preview.webp',
  'other-articles': '/2027/thumbnail-other-articles.webp',
}

/**
 * The optimised copy of an article's thumbnail. Articles keep the
 * `thumbnailImage` value they were published with; the mapping lives here, so
 * `lib/articles.ts` is never edited.
 */
export function thumbPath(image?: string): string {
  const base = (image ?? '').replace(/^\/thumbnail-/, '').replace(/\.png$/, '')
  return THUMBS[base] ?? THUMBS['race-preview']
}

/** Em dashes do not belong in interface copy, so excerpts read as commas. */
const tidy = (s: string) => s.replace(/ \u2014 /g, ', ')

export interface ArticleView extends HomeArticle {
  /** The 2026 round the story is about, where its title names one. */
  raceRound?: number
}

/**
 * One story, as the design's cards read it. A title of the form
 * "What We Learned: Qatar Grand Prix" splits into the red "What We Learned"
 * kicker and the "Qatar Grand Prix" headline; anything else keeps its whole
 * title under its category.
 */
export function toArticleView(a: Article): ArticleView {
  const rounds = getPastSeason(2026).rounds
  const race = rounds.find(r => a.title.endsWith(r.full))
  const colon = a.title.indexOf(': ')
  const split = colon > 0 && (Boolean(race) || a.title.startsWith('Strategist'))

  const map: CircuitMap | undefined = race ? CIRCUIT_MAPS[race.round] : undefined

  return {
    slug: a.slug,
    title: a.title,
    kick: split ? a.title.slice(0, colon) : a.category,
    head: split ? a.title.slice(colon + 2) : a.title,
    excerpt: tidy(a.excerpt),
    date: a.date,
    readTime: a.readTime,
    articleType: a.articleType,
    icon: a.thumbnailIcon,
    image: thumbPath(a.thumbnailImage),
    map,
    raceRound: race?.round,
  }
}

/** Every story, newest first, as the design reads them. */
export function articleViews(): ArticleView[] {
  return articles.map(toArticleView)
}
