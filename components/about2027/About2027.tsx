import Link from 'next/link'
import { PodcastIcon, XIcon, YouTubeIcon } from '@/components/frame2027/icons'
import Directory from '@/components/home2027/Directory'
import { SPOTIFY_URL, X_URL, YOUTUBE_URL } from '@/components/frame2027/nav'

const EMAIL = 'connect.f1fantasyhub@gmail.com'

const MILESTONES: [string, string][] = [
  ['2008', 'First fantasy game: NRL Fantasy'],
  ['2016', 'Started watching F1'],
  ['2022', 'Founded Formula Fantasy Hub'],
  ['Every', 'Race week covered since launch'],
]

const TIMELINE: [string, string][] = [
  ['2008', 'Starts playing NRL Fantasy, learning to identify value and track form'],
  ['2016', 'Starts watching Formula 1 and becomes a fan of Daniel Ricciardo and his relentless overtaking divebombs'],
  ['2021', 'Moves overseas from Sydney'],
  ['2022', 'Founds Formula Fantasy Hub'],
  ['Now', 'Lead F1 Fantasy columnist for formula1.com'],
]

const PUBLISHED = ['formula1.com', 'Motorsport.com', 'Motorsport Magazine']
const INTERVIEWED = ['Tom Bellingham', 'Laura Winter', 'Lawrence Barretto', 'Alex Brundle', 'Nate Saunders']

const MailIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
    <rect x="2" y="5" width="20" height="14" rx="1" />
    <path d="M2 7l10 7 10-7" />
  </svg>
)

const CONTACTS: [string, string, string, React.ReactNode][] = [
  ['Email', EMAIL, `mailto:${EMAIL}`, <MailIcon key="mail" />],
  ['YouTube', '@formulafantasyhub', YOUTUBE_URL, <YouTubeIcon key="yt" size={22} />],
  ['Spotify', 'Formula Fantasy Hub podcast', SPOTIFY_URL, <PodcastIcon key="sp" size={21} />],
  ['X / Twitter', '@F_FantasyHub', X_URL, <XIcon key="x" size={18} />],
]

export default function About2027() {
  return (
    <>
      <div className="w ab">
        <div>
          <h1>Rob Beaumont and Formula Hub</h1>
        </div>
        <div>
          <p className="st">
            Data-led F1 Fantasy strategy from the writer behind formula1.com&rsquo;s weekly
            Strategist Selection column and the founder of Formula Fantasy Hub.
          </p>
          <p className="r">Lead F1 Fantasy columnist, formula1.com</p>
          <div className="btns">
            <Link className="btn r" href="/news">Read the latest</Link>
            <a className="btn" href="#contact">Get in touch</a>
          </div>
        </div>
      </div>

      <div className="w">
        <div className="keyf" style={{ marginTop: 0, '--c': 'var(--text)' } as React.CSSProperties}>
          {MILESTONES.map(([big, small]) => (
            <div key={big}>
              <b>{big}</b>
              <span>{small}</span>
            </div>
          ))}
        </div>

        <section className="sp3 rv">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/2027/rob3.webp" alt="Rob Beaumont trackside" />
          <div>
            <h2>The journey</h2>
            <div className="prose">
              <p>
                Rob Beaumont grew up in Sydney, Australia, where he played and followed a wide
                range of sports from a young age. In late 2021, he moved overseas, and his career
                has since led him into Formula 1.
              </p>
            </div>
            <ol className="tlx">
              {TIMELINE.map(([when, what]) => (
                <li key={when}>
                  <span className="num">{when}</span>
                  <span>{what}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="sp3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/2027/rob2.webp" alt="Rob Beaumont outside a team garage" />
          <div>
            <h2>Formula Hub and the community</h2>
            <div className="prose">
              <p>
                Formula Hub is built for F1 fans of every level, from those who follow every
                session to those who watch the occasional race. The site brings together race
                data, championship standings and F1 Fantasy strategy, and is designed to be easy
                to navigate.
              </p>
              <p>
                New content is added regularly, covering both the racing and F1 Fantasy. This
                includes race week previews, technical upgrade analysis and circuit data such as
                overtaking and retirement trends, with further features planned for future
                seasons.
              </p>
              <p>
                Rob founded Formula Fantasy Hub in 2022, when very little content focused solely
                on F1 Fantasy. Few creators were covering the game in any depth, so he decided to
                start producing that content himself, with a focus on data-led team selection and
                strategy.
              </p>
              <p>
                Formula Fantasy Hub is now the most followed dedicated F1 Fantasy community on
                YouTube and X, and he has published content every race week since its launch.
              </p>
              <p>
                The community plays a large part in this. Members regularly share tips, discuss
                their teams and compare chip strategies throughout the season. New players receive
                plenty of support, and experienced players are just as willing to learn from
                others.
              </p>
              <p>
                F1 Fantasy has also grown considerably since 2022. The player base continues to
                expand each season, more creators now cover the game, and discussion around team
                selection and strategy has become far more detailed.
              </p>
            </div>
          </div>
        </section>

        <section className="sp3 rv">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/2027/rob1.webp" alt="Rob Beaumont at a broadcast desk" />
          <div>
            <h2>The writing</h2>
            <div className="prose">
              <p>
                Rob has written about sport since childhood. He recorded scores and match reports
                in notebooks, read the statistics in the newspaper&rsquo;s sports section, and
                commentated games at home.
              </p>
              <p>
                He enjoys analysing data and presenting it clearly, particularly for fans making
                decisions about their F1 Fantasy teams. His approach centres on turning statistics
                such as recent form, price changes and ownership levels into practical advice that
                players can use each race week.
              </p>
              <p>
                He is now the lead F1 Fantasy columnist for formula1.com, where he writes the
                weekly Strategist Selection column on who to pick, who to sell and when to use
                chips. His podcast, Formula Fantasy Hub, joined the Sports Social Podcast Network
                in 2025. His work has also appeared in Motorsport.com, Motorsport Magazine and other
                publications, and he has interviewed Tom Bellingham, Laura Winter, Lawrence Barretto,
                Alex Brundle and Nate Saunders.
              </p>
            </div>
            <div className="lst">
              <div>
                <h3>Published in</h3>
                <ul>{PUBLISHED.map(x => <li key={x}>{x}</li>)}</ul>
              </div>
              <div>
                <h3>Has interviewed</h3>
                <ul>{INTERVIEWED.map(x => <li key={x}>{x}</li>)}</ul>
              </div>
            </div>
          </div>
        </section>

        <section className="cb" id="contact">
          <div>
            <h2>Get in touch</h2>
            <div className="prose">
              <p>
                Rob welcomes fantasy questions, collaboration ideas and feedback on the site, as
                well as general discussion about the latest race. He can be contacted by email, or
                through Formula Fantasy Hub on YouTube, Spotify and X, using the links below.
              </p>
            </div>
          </div>
          <div className="ctc">
            {CONTACTS.map(([label, value, href, icon]) => (
              <a key={label} href={href} target="_blank" rel="noopener">
                <b>{label}</b>
                <span>{value}</span>
                {icon}
              </a>
            ))}
          </div>
        </section>
      </div>

      <Directory />
    </>
  )
}
