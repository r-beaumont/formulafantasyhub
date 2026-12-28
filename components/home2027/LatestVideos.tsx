'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { YouTubeIcon } from '@/components/frame2027/icons'
import { YOUTUBE_URL } from '@/components/frame2027/nav'

interface Video {
  id: string
  title: string
  date: string
  thumbnail: string
}

/** "2 December 2026" from the feed's ISO publish date. */
const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

/**
 * The Latest Videos column, from the existing `/api/youtube` route. If the
 * feed cannot be read the column says so and still links to the channel,
 * rather than leaving an empty space.
 */
export default function LatestVideos() {
  const [videos, setVideos] = useState<Video[] | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    fetch('/api/youtube')
      .then(res => {
        if (!res.ok) throw new Error('YouTube feed request failed')
        return res.json()
      })
      .then(({ videos: feed }) => {
        const items = (feed?.items ?? [])
          .filter((i: { id?: { videoId?: string } }) => i?.id?.videoId)
          .slice(0, 4)
          .map((i: { id: { videoId: string }; snippet: Record<string, any> }) => ({
            id: i.id.videoId,
            title: i.snippet.title as string,
            date: fmtDate(i.snippet.publishedAt as string),
            thumbnail: (i.snippet.thumbnails?.high?.url ?? i.snippet.thumbnails?.default?.url) as string,
          }))
        if (!items.length) throw new Error('No videos in feed')
        if (!cancelled) setVideos(items)
      })
      .catch(() => { if (!cancelled) setFailed(true) })
    return () => { cancelled = true }
  }, [])

  const actions = (
    <div className="act">
      <Link className="btn" href="/videos">View all videos</Link>
      <a className="btn r" href={YOUTUBE_URL} target="_blank" rel="noopener">
        <YouTubeIcon size={18} />Subscribe on YouTube
      </a>
    </div>
  )

  const head = (
    <div className="sh"><h2>Latest Videos</h2></div>
  )

  if (failed) {
    return (
      <div className="col">
        {head}
        <div className="empty">
          <b>Videos could not load</b>
          The YouTube feed did not answer. Watch the latest on the channel instead.
        </div>
        {actions}
      </div>
    )
  }

  if (!videos) {
    return (
      <div className="col">
        {head}
        <p className="lede">Loading videos&hellip;</p>
        {actions}
      </div>
    )
  }

  const [first, ...rest] = videos
  const watch = (id: string) => `https://www.youtube.com/watch?v=${id}`

  return (
    <div className="col">
      {head}
      <a className="ft" href={watch(first.id)} target="_blank" rel="noopener">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <span className="im"><img src={first.thumbnail} alt="" /></span>
        <h3>{first.title}</h3>
        <p className="m">{first.date}</p>
      </a>
      {rest.map(v => (
        <a className="row" href={watch(v.id)} target="_blank" rel="noopener" key={v.id}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <span className="im"><img src={v.thumbnail} alt="" /></span>
          <div>
            <h3>{v.title}</h3>
            <p className="m">{v.date}</p>
          </div>
        </a>
      ))}
      {actions}
    </div>
  )
}
