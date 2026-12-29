import Link from 'next/link'
import { SectionIcon } from '@/components/fh27/SectionIcons'

/** The four section cards that close the home page. */
const QUICK: [string, string, string, string, string][] = [
  ['/race-hub', 'hub', 'Race Hub', 'Live timing, results & circuit info', '#E8002D'],
  ['/f1-fantasy', 'trophy', 'F1 Fantasy', 'Data-driven F1 Fantasy analysis', '#FFB800'],
  ['/standings', 'chart', 'Standings', 'Full championship standings & data', '#00A8FF'],
  ['/videos', 'play', 'Videos', 'Your go-to F1 Fantasy content', '#00D47E'],
]

export default function Directory() {
  return (
    <nav className="dir" aria-label="Sections" id="dir">
      <div className="w">
        {QUICK.map(([href, icon, title, blurb, accent]) => (
          <Link key={href} href={href} style={{ '--ac': accent } as React.CSSProperties}>
            <SectionIcon name={icon} />
            <b>{title}</b>
            <p>{blurb}</p>
          </Link>
        ))}
      </div>
    </nav>
  )
}
