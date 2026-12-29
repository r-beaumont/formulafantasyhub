'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Flag27 } from '@/components/frame2027/icons'
import Tabs27 from '@/components/fh27/Tabs'
import { longDate } from '@/components/fh27/dates'

export interface NewsStory {
  slug: string
  title: string
  excerpt: string
  /** "Dec 28, 2026", as `lib/articles.ts` stores it. */
  date: string
  readTime: number
  /** "F1 Fantasy" or "F1". */
  articleType: string
  category: string
  /** Flag code centred on the thumbnail. */
  icon: string
  /** The optimised thumbnail in /public/2027. */
  image: string
}

/** How many stories appear under the lead, and how many each press adds. */
const PAGE = 9

type Filter = 'all' | 'F1 Fantasy' | 'F1'

/** The saved photo with the country flag centred on it. */
function Thumb({ story, flagHeight }: { story: NewsStory; flagHeight: number }) {
  return (
    <span className="im">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={story.image} alt="" />
      {story.icon ? <Flag27 code={story.icon} height={flagHeight} /> : null}
    </span>
  )
}

function Meta({ story }: { story: NewsStory }) {
  return (
    <p className="m">
      <span className="ty">{story.articleType}</span>
      {story.category}, {longDate(story.date)}
    </p>
  )
}

/** Latest News: the newest story large, then a grid that grows on request. */
export default function News2027({ stories }: { stories: NewsStory[] }) {
  const [filter, setFilter] = useState<Filter>('all')
  const [shown, setShown] = useState(PAGE)

  const matching = (f: Filter) => stories.filter(a => f === 'all' || a.articleType === f)
  const list = matching(filter)
  const [lead, ...rest] = list
  const grid = rest.slice(0, shown)

  const tab = (value: Filter, label: string) =>
    [value, <>{label}<small>{matching(value).length}</small></>] as const

  return (
    <>
      <div className="w phd">
        <h1>Latest News</h1>
        <p className="st">F1 and F1 Fantasy news, analysis and insights.</p>
      </div>

      <div className="w end">
        <div className="bar2">
          <Tabs27
            label="Filter articles"
            value={filter}
            items={[tab('all', 'All'), tab('F1 Fantasy', 'F1 Fantasy'), tab('F1', 'F1')]}
            onSelect={v => { setFilter(v); setShown(PAGE) }}
          />
        </div>

        {lead ? (
          <Link className="fe" href={`/news/${lead.slug}`}>
            <Thumb story={lead} flagHeight={60} />
            <div>
              <Meta story={lead} />
              <h2>{lead.title}</h2>
              <p className="x">{lead.excerpt}</p>
              <p className="m">Rob Beaumont, {lead.readTime} min read</p>
            </div>
          </Link>
        ) : null}

        <div className="ng3">
          {grid.map(a => (
            <Link href={`/news/${a.slug}`} key={a.slug}>
              <Thumb story={a} flagHeight={44} />
              <h3>{a.title}</h3>
              <p className="x">{a.excerpt}</p>
              <Meta story={a} />
            </Link>
          ))}
        </div>

        {rest.length > shown ? (
          <button className="btn moreb" type="button" onClick={() => setShown(n => n + PAGE)}>
            Show more articles
          </button>
        ) : null}
      </div>
    </>
  )
}
