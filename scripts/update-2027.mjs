/**
 * Updates the 2027 session times and results without anyone pressing a button.
 * Run by .github/workflows/auto-update-2027.yml. It never touches anything but
 * data/2027/calendar.json (`sessions` only) and data/2027/results-2027.json.
 *
 * F1DB (CC BY 4.0) supplies the data. OpenF1 is only a second opinion: nothing
 * from it is stored. A change is written only when both agree. Anything else is
 * left alone and reported, so the site keeps its last good version.
 */
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const HOUR = 3600_000
/** How long the sources get to settle before a held result is worth an email. */
const GRACE = 24 * HOUR
/** Every 2026 race was in F1DB within 14 hours of its start. */
const LATE = 36 * HOUR

const RACE = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1]
const SPRINT = [8, 7, 6, 5, 4, 3, 2, 1]

/** F1DB's name for each round, in order. A cancelled or moved race breaks this. */
const ROUNDS = [
  'bahrain', 'saudi-arabia', 'australia', 'japan', 'china', 'miami', 'canada', 'monaco',
  'portugal', 'great-britain', 'austria', 'belgium', 'hungary', 'italy', 'spain', 'azerbaijan',
  'turkey', 'singapore', 'united-states', 'mexico', 'sao-paulo', 'las-vegas', 'qatar', 'abu-dhabi',
]
/** The two drivers F1DB lists under a different name from grid.json. */
const ALIAS = { 'alex-albon': 'alexander-albon', 'carlos-sainz': 'carlos-sainz-jr' }

const SESSIONS = [
  ['Practice 1', 'freePractice1', 60],
  ['Practice 2', 'freePractice2', 60],
  ['Sprint Qualifying', 'sprintQualifying', 44],
  ['Practice 3', 'freePractice3', 60],
  ['Sprint', 'sprintRace', 60],
  ['Qualifying', 'qualifying', 60],
  ['Race', '', 120],
]

const slug = s =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-')

/* ── reading F1DB ──────────────────────────────────────────────────── */

const unquote = v => v.trim().replace(/^"(.*)"$/, '$1')

/** A flat `key: value` file. */
export function parseMap(text) {
  const out = {}
  for (const line of text.split(/\r?\n/)) {
    const m = /^([A-Za-z0-9]+):(.*)$/.exec(line)
    if (m) out[m[1]] = unquote(m[2])
  }
  return out
}

/** A flat list of `- key: value` records. */
export function parseList(text) {
  const out = []
  for (const line of text.split(/\r?\n/)) {
    const m = /^(- |  )([A-Za-z0-9]+):(.*)$/.exec(line)
    if (!m) continue
    if (m[1] === '- ') out.push({})
    if (out.length) out[out.length - 1][m[2]] = unquote(m[3])
  }
  return out
}

/* ── results ───────────────────────────────────────────────────────── */

const positionOf = p => (/^\d+$/.test(p) ? Number(p) : p)

/**
 * F1DB rows as results-2027.json stores them. Throws if anything is unfamiliar.
 * `standIn(id)` looks up a driver who raced but is not on the 2027 grid. Their
 * row carries its own flag, code and number, since grid.json has none for them.
 */
export function convertRows(rows, grid, standIn) {
  if (rows.length !== grid.length) {
    throw new Error(`F1DB lists ${rows.length} drivers and there should be ${grid.length}`)
  }
  const byId = new Map(grid.map(d => [ALIAS[slug(d.name)] ?? slug(d.name), d]))
  const teams = new Map(grid.map(d => [slug(d.team), d.team]))
  return rows.map((r, i) => {
    const team = teams.get(r.constructorId)
    if (!team) throw new Error(`${r.constructorId} is not a team in grid.json`)
    const regular = byId.get(r.driverId)
    const extra = regular ? null : standIn(r.driverId)
    if (!regular && !(extra?.name && extra.flag && extra.code)) {
      throw new Error(`${r.driverId} raced but could not be looked up`)
    }
    const position = positionOf(r.position)
    if (typeof position === 'number' ? position !== i + 1 : !['DNF', 'DNS', 'DSQ', 'NC'].includes(position)) {
      throw new Error(`${r.driverId} has an unexpected position, "${r.position}"`)
    }
    return {
      driver: (regular ?? extra).name,
      team,
      grid: r.gridPosition === 'PL' ? 'PL' : r.gridPosition ? Number(r.gridPosition) : null,
      position,
      time: (position === 1 ? r.time : r.gap || r.reasonRetired) || '',
      ...(extra ? { flag: extra.flag, code: extra.code, number: Number(r.driverNumber) } : {}),
    }
  })
}

/**
 * The ways F1DB, OpenF1 and the site's own points rules disagree about one
 * session. An empty list means the result is safe to publish.
 */
export function checkResult(rows, openf1, session) {
  const table = session === 'Sprint' ? SPRINT : RACE
  const other = new Map(openf1.map(o => [o.driver_number, o]))
  const out = []
  if (other.size !== rows.length) out.push(`OpenF1 lists ${other.size} drivers, F1DB ${rows.length}`)
  for (const r of rows) {
    const position = positionOf(r.position)
    const points = Number(r.points || 0)
    const due = typeof position === 'number' ? table[position - 1] ?? 0 : 0
    if (points !== due) out.push(`${r.driverId}: F1DB gives ${points} points, the site would give ${due}`)

    const o = other.get(Number(r.driverNumber))
    if (!o) { out.push(`${r.driverId}: missing from OpenF1`); continue }
    // OpenF1 has no label for "not classified": it leaves the position empty.
    const theirs = o.dsq ? 'DSQ' : o.dns ? 'DNS' : o.position ?? (o.dnf ? 'DNF' : 'NC')
    if (theirs !== position) out.push(`${r.driverId}: F1DB says ${position}, OpenF1 says ${theirs}`)
    if (Number(o.points ?? 0) !== points) {
      out.push(`${r.driverId}: F1DB gives ${points} points, OpenF1 ${o.points ?? 0}`)
    }
  }
  return out
}

/* ── session times ─────────────────────────────────────────────────── */

/** A round's timetable from F1DB, in running order, or null while incomplete. */
export function sessionsOf(race) {
  const list = []
  for (const [name, key, duration] of SESSIONS) {
    const date = key ? race[`${key}Date`] : race.date
    const time = key ? race[`${key}Time`] : race.time
    if (!date) continue
    if (!time) return null
    list.push({ name, start: `${date}T${time}:00Z`, duration })
  }
  return list.length === 5 ? list : null
}

/** What is wrong with a round's timetable, before it is compared with OpenF1. */
export function checkSessions(list, round) {
  const out = []
  if (list.some(s => s.name === 'Sprint') !== round.sprint) out.push('the sprint format has changed')
  const day = new Intl.DateTimeFormat('en-CA', { timeZone: round.tz }).format(new Date(list[0].start))
  if (day !== round.start) out.push(`the weekend now starts on ${day}, not ${round.start}`)
  if (list.some((s, i) => i && Date.parse(s.start) <= Date.parse(list[i - 1].start))) {
    out.push('the sessions are out of order')
  }
  return out
}

/* ── the run ───────────────────────────────────────────────────────── */

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b)

/**
 * Works out what should change. `f1db(file)` returns a 2027 F1DB file's text or
 * null, and `openf1(path)` returns parsed JSON, so a past season can be replayed.
 */
export async function plan({ calendar, results, grid, f1db, races, standIn, openf1, now }) {
  const next = { calendar: structuredClone(calendar), results: structuredClone(results) }
  const changes = []
  const alerts = []

  if (races.length !== calendar.length) {
    alerts.push({
      title: 'Auto-update paused: the race calendar has changed',
      lines: [`F1DB lists ${races.length} races and the site has ${calendar.length}.`],
    })
    return { next, changes, alerts }
  }

  let listing
  const sessionList = async () => (listing ??= await openf1('sessions?year=2027'))
  /** OpenF1's sessions for a round, found by the race being within two days. */
  const openWeekend = async raceStart => {
    const all = await sessionList()
    const race = all.find(s => s.session_name === 'Race' && !s.is_cancelled
      && Math.abs(Date.parse(s.date_start) - Date.parse(raceStart)) < 48 * HOUR)
    return race ? all.filter(s => s.meeting_key === race.meeting_key) : []
  }

  for (const round of next.calendar) {
    const dir = races[round.round - 1]
    const race = parseMap(f1db(`${dir}/race.yml`) ?? '')
    if (race.grandPrixId !== ROUNDS[round.round - 1]) {
      alerts.push({
        title: `Auto-update paused: round ${round.round} is no longer the ${round.full}`,
        lines: [`F1DB now has "${race.grandPrixId}" as round ${round.round}.`],
      })
      return { next: { calendar, results }, changes: [], alerts }
    }

    /* Session times, until the race has started. */
    const list = sessionsOf(race)
    const begun = round.sessions.length && Date.parse(round.sessions[4].start) < now
    if (list && !begun && !same(list, round.sessions)) {
      const wrong = checkSessions(list, round)
      if (!wrong.length) {
        const theirs = await openWeekend(list[4].start)
        for (const s of list) {
          const o = theirs.find(x => x.session_name === s.name)
          if (!o || Date.parse(o.date_start) !== Date.parse(s.start)) {
            wrong.push(`${s.name}: F1DB says ${s.start}, OpenF1 says ${o?.date_start ?? 'nothing'}`)
          }
        }
      }
      if (wrong.length) {
        alerts.push({ title: `Session times need a look: ${round.full}`, lines: wrong })
      } else {
        round.sessions = list
        changes.push(`${round.full} session times`)
      }
    }

    /* Results: the sprint, then the race. Finished rounds are re-checked all season. */
    for (const [name, key, file] of [['Sprint', 'sprint', 'sprint-race-results.yml'], ['Race', 'race', 'race-results.yml']]) {
      const session = round.sessions.find(s => s.name === name)
      if (!session || Date.parse(session.start) > now) continue
      const age = now - Date.parse(session.start)
      const stored = next.results[round.round]?.[key]
      const title = `${name === 'Sprint' ? 'Sprint result' : 'Result'} needs a look: ${round.full}`

      const text = f1db(`${dir}/${file}`)
      if (!text) {
        if (age > LATE) alerts.push({ title, lines: ['F1DB has not published this result yet.'] })
        continue
      }

      const rows = parseList(text)
      let wrong = []
      let entry
      try {
        entry = convertRows(rows, grid, standIn)
      } catch (e) {
        wrong = [e.message]
      }
      const pole = key === 'race' ? entry?.find(r => r.grid === 1)?.driver : undefined
      if (entry && same(entry, stored) && (key === 'sprint' || pole === next.results[round.round]?.pole)) continue

      if (entry) {
        const o = (await openWeekend(session.start)).find(s => s.session_name === name)
        wrong = o
          ? checkResult(rows, await openf1(`session_result?session_key=${o.session_key}`), name)
          : ['OpenF1 does not list this session']
      }
      if (wrong.length) {
        // A brand new result often differs for a few hours while penalties land.
        // An unfamiliar driver or label never fixes itself, so that is not held.
        if (stored || !entry || age > GRACE) alerts.push({ title, lines: wrong })
        continue
      }
      next.results[round.round] = {
        ...next.results[round.round],
        ...(pole ? { pole } : {}),
        [key]: entry,
      }
      changes.push(`${round.full} ${name === 'Sprint' ? 'Sprint' : 'race'} result${stored ? ' (corrected)' : ''}`)
    }
  }
  return { next, changes, alerts }
}

/** OpenF1 allows 30 requests a minute; a run makes a handful at most. */
async function openf1(query) {
  for (let i = 0; ; i++) {
    try {
      const res = await fetch(`https://api.openf1.org/v1/${query}`, { signal: AbortSignal.timeout(30_000) })
      // OpenF1 answers 404 when a session has no rows yet.
      if (res.status === 404) return []
      if (!res.ok) throw new Error(`OpenF1 answered ${res.status}`)
      return await res.json()
    } catch (e) {
      if (i === 2) throw e
      await new Promise(r => setTimeout(r, 15_000))
    }
  }
}

async function main() {
  const data = path.join(process.env.F1DB_DIR, 'src/data')
  const season = path.join(data, 'seasons/2027/races')
  const file = name => path.join('data/2027', name)
  const read = name => JSON.parse(fs.readFileSync(file(name), 'utf8'))
  const calendar = read('calendar.json')
  const results = read('results-2027.json')

  const { next, changes, alerts } = await plan({
    calendar, results, grid: read('grid.json'),
    races: fs.readdirSync(season).sort(),
    f1db: name => {
      const p = path.join(season, name)
      return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null
    },
    standIn: id => {
      const get = p => (fs.existsSync(p) ? parseMap(fs.readFileSync(p, 'utf8')) : {})
      const d = get(path.join(data, 'drivers', `${id}.yml`))
      const c = get(path.join(data, 'countries', `${d.nationalityCountryId}.yml`))
      return { name: d.name, code: d.abbreviation, flag: c.alpha2Code?.toLowerCase() }
    },
    openf1,
    now: Date.now(),
  })

  if (!same(next.calendar, calendar)) fs.writeFileSync(file('calendar.json'), JSON.stringify(next.calendar, null, 1))
  if (!same(next.results, results)) fs.writeFileSync(file('results-2027.json'), JSON.stringify(next.results, null, 1) + '\n')

  // The workflow commits using the first file and opens issues from the second.
  const out = process.env.RUNNER_TEMP
  fs.writeFileSync(path.join(out, 'changes.txt'), changes.join(', '))
  fs.writeFileSync(path.join(out, 'alerts.json'), JSON.stringify(alerts))
  console.log('Changes:', changes.length ? changes.join(', ') : 'none')
  console.log('Held back:', alerts.length ? JSON.stringify(alerts, null, 2) : 'nothing')
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main()
