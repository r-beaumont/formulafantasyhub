import Link from 'next/link'
import { Thumb, type HomeArticle } from './LeadStory'
import { longDate } from '@/components/fh27/dates'

/** The Latest News column: the newest story large, then three rows. */
export default function LatestNews({ articles }: { articles: HomeArticle[] }) {
  const [first, ...rest] = articles
  const meta = (a: HomeArticle) => (
    <p className="m"><span className="ty">{a.articleType}</span>{longDate(a.date)}</p>
  )

  return (
    <div className="col">
      <div className="sh"><h2>Latest News</h2></div>
      <Link className="ft" href={`/news/${first.slug}`}>
        <Thumb image={first.image} icon={first.icon} flagHeight={52} />
        <h3>{first.title}</h3>
        {meta(first)}
      </Link>
      {rest.map(a => (
        <Link className="row" href={`/news/${a.slug}`} key={a.slug}>
          <Thumb image={a.image} icon={a.icon} flagHeight={24} />
          <div>
            <h3>{a.title}</h3>
            {meta(a)}
          </div>
        </Link>
      ))}
      <div className="act">
        <Link className="btn" href="/news">View all news</Link>
      </div>
    </div>
  )
}
