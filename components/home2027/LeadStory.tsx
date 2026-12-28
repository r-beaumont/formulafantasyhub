import Link from 'next/link'
import { Flag27 } from '@/components/frame2027/icons'
import { Track } from '@/components/fh27/Track'
import { longDate } from '@/components/fh27/dates'
import type { CircuitMap } from '@/lib/season2027'

export interface HomeArticle {
  slug: string
  /** The red line above the headline: the part before the colon, or the category. */
  kick: string
  /** The headline itself: the part after the colon, or the whole title. */
  head: string
  title: string
  excerpt: string
  date: string
  readTime: number
  articleType: string
  /** Flag code centred on the thumbnail. */
  icon: string
  /** The thumbnail photo in /public/2027. */
  image: string
  /** The circuit outline, for the two "What We Learned" stories. */
  map?: CircuitMap
}

/** The saved photo with the country flag centred on it. No tint of any kind. */
export function Thumb({ image, icon, flagHeight }: { image: string; icon?: string; flagHeight: number }) {
  return (
    <span className="im">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt="" />
      {icon ? <Flag27 code={icon} height={flagHeight} /> : null}
    </span>
  )
}

/** Hyphenated words are kept whole, so they never break across two lines. */
function keepHyphensWhole(head: string) {
  return head.split(/(\S+-\S+)/g).map((part, i) =>
    i % 2 ? <span className="nb1" key={i}>{part}</span> : <span key={i}>{part}</span>,
  )
}

export interface LeadStoryProps {
  lead: HomeArticle
  /** The newest two "What We Learned" race stories that are not the lead. */
  under: HomeArticle[]
  podium: {
    /** The race the podium belongs to, without "Grand Prix". */
    race: string
    places: { name: string; last: string; code: string; number: number; colour: string; flag: string }[]
  }
}

export default function LeadStory({ lead, under, podium }: LeadStoryProps) {
  return (
    <article id="lead">
      <Link className="lead" href={`/news/${lead.slug}`}>
        <Thumb image={lead.image} icon={lead.icon} flagHeight={64} />
        <div className="tx">
          <p className="kick">{lead.kick}</p>
          {/* Long headlines drop a size so they still balance on three lines. */}
          <h1 className={lead.head.length > 26 ? 'lg' : undefined}>{keepHyphensWhole(lead.head)}</h1>
          <p className="st">{lead.excerpt}</p>
          <p className="m">Rob Beaumont, {longDate(lead.date)}, {lead.readTime} min read</p>
        </div>
      </Link>

      <div className="und">
        {under.map(a => (
          <Link className="sty" href={`/news/${a.slug}`} key={a.slug}>
            <div>
              <p className="kick">{a.kick}</p>
              <h3>{a.head}</h3>
              <p className="m">{longDate(a.date)}</p>
            </div>
            {a.map ? <Track map={a.map} width={2.2} start={false} /> : <span />}
            <p className="x">{a.excerpt.replace(/ Here is what.*$/, '')}</p>
          </Link>
        ))}
      </div>

      <div className="pds">
        <p><b>Last podium</b>{podium.race}</p>
        <ol>
          {podium.places.map((d, i) => (
            <li key={d.name}>
              <i className="nt" style={{ '--tc': d.colour } as React.CSSProperties}>{d.number}</i>
              <span>
                <Flag27 code={d.flag} height={12} />
                <b title={d.name}>
                  <i className="fl">{d.last}</i>
                  <i className="cd">{d.code}</i>
                </b>
              </span>
              <em>{i + 1}</em>
            </li>
          ))}
        </ol>
      </div>

      <Link className="btn" href="/news">View all news</Link>
    </article>
  )
}
