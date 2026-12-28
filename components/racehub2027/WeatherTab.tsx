'use client'

import { useEffect, useRef, useState } from 'react'
import { daysUntil } from '@/components/fh27/dates'
import { WeatherIcon, weatherFor } from './weatherIcons'
import type { HubRound } from '@/lib/racehub2027'

interface Current {
  temperature_2m: number
  relative_humidity_2m: number
  precipitation: number
  weather_code: number
  surface_pressure: number
  wind_speed_10m: number
  wind_direction_10m: number
}

interface Daily {
  time: string[]
  weather_code: number[]
  temperature_2m_max: number[]
  temperature_2m_min: number[]
  precipitation_probability_max: number[]
  wind_speed_10m_max: number[]
}

const COMPASS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']

/**
 * Conditions at the circuit, from the site's existing `/api/current-conditions`
 * and `/api/forecast` routes. A reply that lands after the round has changed is
 * dropped, so the panel always matches the selected circuit.
 */
export default function WeatherTab({ round, now }: { round: HubRound; now: number }) {
  const [data, setData] = useState<{ current: Current; daily: Daily } | null>(null)
  const [failed, setFailed] = useState(false)
  const wanted = useRef(round.round)

  useEffect(() => {
    wanted.current = round.round
    setData(null)
    setFailed(false)
    let cancelled = false
    const query = `lat=${round.lat}&lon=${round.lon}`

    Promise.all([
      fetch(`/api/current-conditions?${query}`).then(r => { if (!r.ok) throw new Error('current'); return r.json() }),
      fetch(`/api/forecast?${query}`).then(r => { if (!r.ok) throw new Error('forecast'); return r.json() }),
    ])
      .then(([current, forecast]) => {
        // Ignore a reply for a round the page has already moved on from.
        if (cancelled || wanted.current !== round.round) return
        if (!current || current.error || !forecast?.daily) throw new Error('empty')
        setData({ current, daily: forecast.daily })
      })
      .catch(() => { if (!cancelled && wanted.current === round.round) setFailed(true) })

    return () => { cancelled = true }
  }, [round.round, round.lat, round.lon])

  const far = daysUntil(round.start, now) > 7
  const head = (
    <div className="bar2" style={{ marginBottom: '18px' }}>
      <div>
        <h2>Conditions at the circuit now</h2>
        <p className="lede" style={{ marginTop: '6px' }}>
          {far
            ? `The race weekend forecast appears here in the week before ${round.full}. Until then, this is today's weather in ${round.country}.`
            : 'Updated every hour.'}{' '}
          Weather data by{' '}
          <a className="more" href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a>.
        </p>
      </div>
    </div>
  )

  if (failed) {
    return (
      <>
        {head}
        <div className="empty">
          <b>Weather could not load</b>
          The weather service did not answer. Try again in a few minutes.
        </div>
      </>
    )
  }

  if (!data) return <>{head}<p className="lede">Loading weather&hellip;</p></>

  const c = data.current
  const d = data.daily
  const dir = COMPASS[Math.round(c.wind_direction_10m / 45) % 8]
  const cells: [string, string][] = [
    ['Conditions', weatherFor(c.weather_code)[1]],
    ['Air temperature', `${Math.round(c.temperature_2m)}\u00B0C`],
    ['Wind', `${Math.round(c.wind_speed_10m)} km/h ${dir}`],
    ['Humidity', `${c.relative_humidity_2m}%`],
    ['Pressure', `${Math.round(c.surface_pressure)} hPa`],
    ['Rainfall', c.precipitation > 0 ? `${c.precipitation} mm` : 'None'],
  ]

  return (
    <>
      {head}
      <div className="wx">
        {cells.map(([k, v]) => (
          <div key={k}><span>{k}</span><b className="num">{v}</b></div>
        ))}
      </div>
      <section className="sec">
        <div className="sh"><h2>Seven-day forecast</h2></div>
        <div className="fc">
          {d.time.map((t, i) => {
            const [icon, label] = weatherFor(d.weather_code[i])
            const rain = d.precipitation_probability_max[i]
            return (
              <div key={t}>
                <span>
                  {new Date(t + 'T12:00Z').toLocaleDateString('en-GB', {
                    weekday: 'short', day: 'numeric', timeZone: 'UTC',
                  })}
                </span>
                <WeatherIcon name={icon} label={label} />
                <span>
                  <b className="num">{Math.round(d.temperature_2m_max[i])}&deg;</b>
                  <small className="num">{Math.round(d.temperature_2m_min[i])}&deg;</small>
                </span>
                <p className={rain >= 40 ? 'wet' : undefined}>Rain {rain}%</p>
                <p>Wind {Math.round(d.wind_speed_10m_max[i])}<span className="km"> km/h</span></p>
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}
