'use client'

import { useEffect, useState } from 'react'
import { PodcastIcon, YouTubeIcon } from '@/components/frame2027/icons'
import { SectionIcon } from '@/components/fh27/SectionIcons'
import { SPOTIFY_URL, YOUTUBE_URL } from '@/components/frame2027/nav'

interface Video {
  id: string
  title: string
  /** "2 December 2026". */
  date: string
  thumbnail: string
}

const watch = (id: string) => `https://www.youtube.com/watch?v=${id}`

const longDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

/** The red play button that appears on a thumbnail under the pointer. */
const Play = () => <span className="pl"><SectionIcon name="play" size={30} /></span>

/**
 * Latest Videos, from the existing `/api/youtube` route. If the feed cannot be
 * read the page says so plainly and still links to the channel.
 */
export default function Videos2027() {
  const [videos, setVideos] = useState<Video[] | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    fetch('/api/youtube')
      .then(res => { if (!res.ok) throw new Error('YouTube feed request failed'); return res.json() })
      .then(({ videos: feed }) => {
        const items: Video[] = (feed?.items ?? [])
          .filter((i: { id?: { videoId?: string } }) => i?.id?.videoId)
          .map((i: { id: { videoId: string }; snippet: Record<string, any> }) => ({
            id: i.id.videoId,
            title: i.snippet.title as string,
            date: longDate(i.snippet.publishedAt as string),
            thumbnail: (i.snippet.thumbnails?.high?.url ?? i.snippet.thumbnails?.default?.url) as string,
          }))
        if (!items.length) throw new Error('No videos in feed')
        if (!cancelled) setVideos(items)
      })
      .catch(() => { if (!cancelled) setFailed(true) })
    return () => { cancelled = true }
  }, [])

  const head = (
    <div className="w phd">
      <h1>Latest Videos</h1>
      <p className="st">
        Your go-to F1 Fantasy content from @formulafantasyhub, with previews, chip calls and team
        reveals every race week.
      </p>
    </div>
  )

  const subscribe = (
    <a className="btn r" href={`${YOUTUBE_URL}?sub_confirmation=1`} target="_blank" rel="noopener">
      <YouTubeIcon size={18} />Subscribe on YouTube
    </a>
  )
  const listen = (
    <a className="btn" href={SPOTIFY_URL} target="_blank" rel="noopener">
      <PodcastIcon size={17} />Listen on Spotify
    </a>
  )

  if (failed || !videos) {
    return (
      <>
        {head}
        <div className="w end">
          {failed ? (
            <div className="empty">
              <b>Videos could not load</b>
              The YouTube feed did not answer. Watch the latest on the channel instead.
            </div>
          ) : (
            <p className="lede">Loading videos&hellip;</p>
          )}
          <div className="act" style={{ maxWidth: '460px' }}>{subscribe}{listen}</div>
        </div>
      </>
    )
  }

  const [first, ...rest] = videos

  return (
    <>
      {head}
      <div className="w end">
        <div className="fe">
          <a className="im" href={watch(first.id)} target="_blank" rel="noopener" aria-label={`Watch ${first.title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={first.thumbnail} alt="" />
            <Play />
          </a>
          <div>
            <p className="m">Latest upload, {first.date}</p>
            <h2>{first.title}</h2>
            <p className="x">
              From Formula Fantasy Hub, the most followed dedicated F1 Fantasy community on
              YouTube and X.
            </p>
            <div className="two">{subscribe}{listen}</div>
          </div>
        </div>

        <div className="ng3">
          {rest.map(v => (
            <a href={watch(v.id)} target="_blank" rel="noopener" key={v.id}>
              <span className="im">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={v.thumbnail} alt="" />
                <Play />
              </span>
              <h3>{v.title}</h3>
              <p className="m">{v.date}</p>
            </a>
          ))}
        </div>
      </div>
    </>
  )
}
