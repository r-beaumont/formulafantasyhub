'use client'

import { useRouter } from 'next/navigation'

/**
 * The season menu. Changing it loads that season's data on the server, so the
 * browser is only ever handed the season it is showing.
 */
export default function SeasonSelect({ season, seasons }: { season: number; seasons: number[] }) {
  const router = useRouter()
  return (
    <label className="ysel">
      Season
      <select
        value={season}
        onChange={e => router.replace(`/standings?season=${e.target.value}`, { scroll: false })}
      >
        {seasons.map(y => <option value={y} key={y}>{y}</option>)}
      </select>
    </label>
  )
}
