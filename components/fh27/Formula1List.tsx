import { Flag27, OutIcon } from '@/components/frame2027/icons'
import type { Formula1Article } from '@/lib/formula1Articles'

const longDate = (iso: string) =>
  new Date(iso + 'T12:00:00Z')
    .toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

/** Links to Rob's columns on formula1.com. Each opens there in a new tab. */
export default function Formula1List({ articles }: { articles: Formula1Article[] }) {
  return (
    <ul className="f1l">
      {articles.map(a => (
        <li key={a.url}>
          <a href={a.url} target="_blank" rel="noopener">
            <span className="fs">{a.flags.map((f, i) => <Flag27 code={f} height={20} key={i} />)}</span>
            <h3>{a.title}</h3>
            <p className="m">{longDate(a.date)}<span>Formula1.com<OutIcon /></span></p>
          </a>
        </li>
      ))}
    </ul>
  )
}
