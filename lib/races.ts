export interface Session {
  name: string
  short?: string
  date: string
  dateISO?: string
  timeUTC: string
  timeLocal: string
  completed: boolean
  duration?: number  // minutes — used to calculate scheduled end time
}

export interface Race {
  round: number
  name: string
  shortName: string
  circuit: string
  country: string
  flag: string
  isSprint: boolean
  timezone: string
  dateRange: string
  sessions: Session[]
  // Championship year this round belongs to. Omitted means the current
  // season (2026) and so a round that exists in SEASON_CALENDAR. Set it only
  // for a race outside that calendar — the 2027 opener — because round
  // numbers repeat every season: a bare `round: 1` lookup against
  // SEASON_CALENDAR resolves to Australia 2026, not Bahrain 2027. Display
  // code checks this before deriving anything from the round number.
  season?: number
  // Only populated alongside `season` — for a 2026 round the coordinates
  // live on its SEASON_CALENDAR entry and are read from there.
  lat?: number
  lon?: number
}

// Official race names, keyed by SEASON_CALENDAR name. Data only — display
// code formats race names through lib/raceNaming.ts, never by hand.
export const RACE_FULL_NAMES: Record<string, string> = {
  'Australia':           'Australian Grand Prix',
  'China':               'Chinese Grand Prix',
  'Japan':               'Japanese Grand Prix',
  'Miami':               'Miami Grand Prix',
  'Canada':              'Canadian Grand Prix',
  'Monaco':              'Monaco Grand Prix',
  'Barcelona-Catalunya': 'Spanish Grand Prix',
  'Austria':             'Austrian Grand Prix',
  'Britain':             'British Grand Prix',
  'Belgium':             'Belgian Grand Prix',
  'Hungary':             'Hungarian Grand Prix',
  'Netherlands':         'Dutch Grand Prix',
  'Italy':               'Italian Grand Prix',
  'Madrid':              'Madrid Grand Prix',
  'Azerbaijan':          'Azerbaijan Grand Prix',
  'Bahrain':             'Bahrain Grand Prix',
  'Singapore':           'Singapore Grand Prix',
  'United States':       'United States Grand Prix',
  'Mexico':              'Mexico City Grand Prix',
  'Brazil':              'São Paulo Grand Prix',
  'Las Vegas':           'Las Vegas Grand Prix',
  'Qatar':               'Qatar Grand Prix',
  'Abu Dhabi':           'Abu Dhabi Grand Prix',
}

// SSR-safe static fallback for the race the site points at —
// computeCurrentRace() overrides this client-side. THE 2026 SEASON IS
// COMPLETE: Abu Dhabi (R23) was the finale and every round in
// SEASON_CALENDAR is now flagged completed, so computeCurrentRace() finds no
// upcoming round and falls through to this value on every render. It is
// therefore no longer a "current round" pointer but the next race the site
// counts down to — Round 1 of 2027.
//
// This is deliberately NOT added to SEASON_CALENDAR. That array is the 2026
// championship: calculateSeasonStats(), the 23-round calendar grid, the
// Races Completed tile, the points-per-race tables and the Race Hub round
// chips all iterate it, and a 2027 row would show up as a 24th round in all
// of them. Keeping the opener here alone leaves every 2026 surface untouched.
//
// `season: 2027` is the flag display code checks before deriving anything
// from `round`, because round 1 in SEASON_CALENDAR is Australia 2026.
//
// SPRINT WEEKEND: session order is FP1, Sprint Qualifying, Sprint Race,
// Qualifying, Race — no FP2 or FP3 — so the lock deadline falls at the
// Sprint Race. `sessions` is intentionally EMPTY: the 2027 session timetable
// has not been published, and inventing times would put fabricated data on
// the countdown. Fill this in once the official schedule is out; the hero
// and lock card both render a "times to be confirmed" state until then.
export const CURRENT_RACE: Race = {
  round: 1,
  season: 2027,
  name: RACE_FULL_NAMES['Bahrain'],
  shortName: 'Bahrain',
  circuit: 'Bahrain International Circuit',
  country: 'Bahrain',
  flag: 'bh',
  isSprint: true,
  timezone: 'Asia/Bahrain',
  dateRange: '12–14 Mar',
  lat: 26.0325,
  lon: 50.5106,
  sessions: [],
}

export const SEASON_CALENDAR: {
  round: number
  name: string
  flag: string
  country: string
  circuit: string
  date: string
  dateRange: string
  sprint: boolean
  completed: boolean
  calledOff: boolean
  meeting_key?: number
  lat?: number
  lon?: number
  weekendStartISO?: string
  timezone: string
  sessions?: { name: string; date: string; duration: number }[]
}[] = [
  {
    round: 1,
    name: 'Australia',
    flag: 'au',
    country: 'Australia',
    circuit: 'Albert Park Circuit',
    date: '8 Mar',
    dateRange: '6–8 Mar',
    sprint: false,
    completed: true,
    calledOff: false,
    meeting_key: 1279,
    lat: -37.8497,
    lon: 144.9680,
    weekendStartISO: '2026-03-06',
    timezone: 'Australia/Melbourne',
    sessions: [
      { name: 'Practice 1', date: '2026-03-06T01:30:00.000Z', duration: 60  },
      { name: 'Practice 2', date: '2026-03-06T05:00:00.000Z', duration: 60  },
      { name: 'Practice 3', date: '2026-03-07T01:30:00.000Z', duration: 60  },
      { name: 'Qualifying', date: '2026-03-07T05:00:00.000Z', duration: 60  },
      { name: 'Race',       date: '2026-03-08T04:00:00.000Z', duration: 120 },
    ],
  },
  {
    round: 2,
    name: 'China',
    flag: 'cn',
    country: 'China',
    circuit: 'Shanghai International Circuit',
    date: '15 Mar',
    dateRange: '13–15 Mar',
    sprint: true,
    completed: true,
    calledOff: false,
    meeting_key: 1280,
    lat: 31.3389,
    lon: 121.2200,
    weekendStartISO: '2026-03-13',
    timezone: 'Asia/Shanghai',
    sessions: [
      { name: 'Practice 1',        date: '2026-03-13T03:30:00.000Z', duration: 60  },
      { name: 'Sprint Qualifying', date: '2026-03-13T07:30:00.000Z', duration: 44  },
      { name: 'Sprint',            date: '2026-03-14T03:00:00.000Z', duration: 60  },
      { name: 'Qualifying',        date: '2026-03-14T07:00:00.000Z', duration: 60  },
      { name: 'Race',              date: '2026-03-15T07:00:00.000Z', duration: 120 },
    ],
  },
  {
    round: 3,
    name: 'Japan',
    flag: 'jp',
    country: 'Japan',
    circuit: 'Suzuka Circuit',
    date: '29 Mar',
    dateRange: '27–29 Mar',
    sprint: false,
    completed: true,
    calledOff: false,
    meeting_key: 1281,
    lat: 34.8431,
    lon: 136.5417,
    weekendStartISO: '2026-03-27',
    timezone: 'Asia/Tokyo',
    sessions: [
      { name: 'Practice 1', date: '2026-03-27T02:30:00.000Z', duration: 60 },
      { name: 'Practice 2', date: '2026-03-27T06:00:00.000Z', duration: 60 },
      { name: 'Practice 3', date: '2026-03-28T02:30:00.000Z', duration: 60 },
      { name: 'Qualifying', date: '2026-03-28T06:00:00.000Z', duration: 60 },
      { name: 'Race',       date: '2026-03-29T05:00:00.000Z', duration: 120 },
    ],
  },
  {
    round: 4,
    name: 'Miami',
    flag: 'us',
    country: 'United States',
    circuit: 'Miami International Autodrome',
    date: '3 May',
    dateRange: '1–3 May',
    sprint: true,
    completed: true,
    calledOff: false,
    meeting_key: 1284,
    lat: 25.9581,
    lon: -80.2389,
    weekendStartISO: '2026-05-01',
    timezone: 'America/New_York',
    sessions: [
      { name: 'Practice 1',        date: '2026-05-01T16:30:00.000Z', duration: 60  },
      { name: 'Sprint Qualifying', date: '2026-05-01T20:30:00.000Z', duration: 44  },
      { name: 'Sprint',            date: '2026-05-02T16:00:00.000Z', duration: 60  },
      { name: 'Qualifying',        date: '2026-05-02T20:00:00.000Z', duration: 60  },
      { name: 'Race',              date: '2026-05-03T20:00:00.000Z', duration: 120 },
    ],
  },
  {
    round: 5,
    name: 'Canada',
    flag: 'ca',
    country: 'Canada',
    circuit: 'Circuit Gilles Villeneuve',
    date: '24 May',
    dateRange: '22–24 May',
    sprint: true,
    completed: true,
    calledOff: false,
    meeting_key: 1285,
    lat: 45.5048,
    lon: -73.5228,
    weekendStartISO: '2026-05-22',
    timezone: 'America/Toronto',
    sessions: [
      { name: 'Practice 1',        date: '2026-05-22T16:30:00.000Z', duration: 60  },
      { name: 'Sprint Qualifying', date: '2026-05-22T20:30:00.000Z', duration: 44  },
      { name: 'Sprint',            date: '2026-05-23T16:00:00.000Z', duration: 60  },
      { name: 'Qualifying',        date: '2026-05-23T20:00:00.000Z', duration: 60  },
      { name: 'Race',              date: '2026-05-24T20:00:00.000Z', duration: 120 },
    ],
  },
  {
    round: 6,
    name: 'Monaco',
    flag: 'mc',
    country: 'Monaco',
    circuit: 'Circuit de Monaco',
    date: '7 Jun',
    dateRange: '5–7 Jun',
    sprint: false,
    completed: true,
    calledOff: false,
    meeting_key: 1286,
    lat: 43.7347,
    lon: 7.4206,
    weekendStartISO: '2026-06-05',
    timezone: 'Europe/Monaco',
    sessions: [
      { name: 'Practice 1', date: '2026-06-05T11:30:00.000Z', duration: 60  },
      { name: 'Practice 2', date: '2026-06-05T15:00:00.000Z', duration: 60  },
      { name: 'Practice 3', date: '2026-06-06T10:30:00.000Z', duration: 60  },
      { name: 'Qualifying', date: '2026-06-06T14:00:00.000Z', duration: 60  },
      { name: 'Race',       date: '2026-06-07T13:00:00.000Z', duration: 120 },
    ],
  },
  {
    round: 7,
    name: 'Barcelona-Catalunya',
    flag: 'es',
    country: 'Spain',
    circuit: 'Circuit de Barcelona-Catalunya',
    date: '14 Jun',
    dateRange: '12–14 Jun',
    sprint: false,
    completed: true,
    calledOff: false,
    meeting_key: 1287,
    lat: 41.5700,
    lon: 2.2611,
    weekendStartISO: '2026-06-12',
    timezone: 'Europe/Madrid',
    sessions: [
      { name: 'Practice 1', date: '2026-06-12T11:30:00.000Z', duration: 60  },
      { name: 'Practice 2', date: '2026-06-12T15:00:00.000Z', duration: 60  },
      { name: 'Practice 3', date: '2026-06-13T10:30:00.000Z', duration: 60  },
      { name: 'Qualifying', date: '2026-06-13T14:00:00.000Z', duration: 60  },
      { name: 'Race',       date: '2026-06-14T13:00:00.000Z', duration: 120 },
    ],
  },
  {
    round: 8,
    name: 'Austria',
    flag: 'at',
    country: 'Austria',
    circuit: 'Red Bull Ring',
    date: '28 Jun',
    dateRange: '26–28 Jun',
    sprint: false,
    completed: true,
    calledOff: false,
    meeting_key: 1288,
    lat: 47.2197,
    lon: 14.7647,
    weekendStartISO: '2026-06-26',
    timezone: 'Europe/Vienna',
    sessions: [
      { name: 'Practice 1', date: '2026-06-26T11:30:00.000Z', duration: 60  },
      { name: 'Practice 2', date: '2026-06-26T15:00:00.000Z', duration: 60  },
      { name: 'Practice 3', date: '2026-06-27T10:30:00.000Z', duration: 60  },
      { name: 'Qualifying', date: '2026-06-27T14:00:00.000Z', duration: 60  },
      { name: 'Race',       date: '2026-06-28T13:00:00.000Z', duration: 120 },
    ],
  },
  {
    round: 9,
    name: 'Britain',
    flag: 'gb',
    country: 'Great Britain',
    circuit: 'Silverstone Circuit',
    date: '5 Jul',
    dateRange: '3–5 Jul',
    sprint: true,
    completed: true,
    calledOff: false,
    meeting_key: 1289,
    lat: 52.0786,
    lon: -1.0169,
    weekendStartISO: '2026-07-03',
    timezone: 'Europe/London',
    sessions: [
      { name: 'Practice 1',        date: '2026-07-03T11:30:00.000Z', duration: 60  },
      { name: 'Sprint Qualifying', date: '2026-07-03T15:30:00.000Z', duration: 44  },
      { name: 'Sprint',            date: '2026-07-04T11:00:00.000Z', duration: 60  },
      { name: 'Qualifying',        date: '2026-07-04T15:00:00.000Z', duration: 60  },
      { name: 'Race',              date: '2026-07-05T14:00:00.000Z', duration: 120 },
    ],
  },
  {
    round: 10,
    name: 'Belgium',
    flag: 'be',
    country: 'Belgium',
    circuit: 'Circuit de Spa-Francorchamps',
    date: '19 Jul',
    dateRange: '17–19 Jul',
    sprint: false,
    completed: true,
    calledOff: false,
    meeting_key: 1290,
    lat: 50.4372,
    lon: 5.9714,
    weekendStartISO: '2026-07-17',
    timezone: 'Europe/Brussels',
    sessions: [
      { name: 'Practice 1', date: '2026-07-17T11:30:00.000Z', duration: 60  },
      { name: 'Practice 2', date: '2026-07-17T15:00:00.000Z', duration: 60  },
      { name: 'Practice 3', date: '2026-07-18T10:30:00.000Z', duration: 60  },
      { name: 'Qualifying', date: '2026-07-18T14:00:00.000Z', duration: 60  },
      { name: 'Race',       date: '2026-07-19T13:00:00.000Z', duration: 120 },
    ],
  },
  {
    round: 11,
    name: 'Hungary',
    flag: 'hu',
    country: 'Hungary',
    circuit: 'Hungaroring',
    date: '26 Jul',
    dateRange: '24–26 Jul',
    sprint: false,
    completed: true,
    calledOff: false,
    meeting_key: 1291,
    lat: 47.5830,
    lon: 19.2486,
    weekendStartISO: '2026-07-24',
    timezone: 'Europe/Budapest',
    sessions: [
      { name: 'Practice 1', date: '2026-07-24T11:30:00.000Z', duration: 60  },
      { name: 'Practice 2', date: '2026-07-24T15:00:00.000Z', duration: 60  },
      { name: 'Practice 3', date: '2026-07-25T10:30:00.000Z', duration: 60  },
      { name: 'Qualifying', date: '2026-07-25T14:00:00.000Z', duration: 60  },
      { name: 'Race',       date: '2026-07-26T13:00:00.000Z', duration: 120 },
    ],
  },
  {
    round: 12,
    name: 'Netherlands',
    flag: 'nl',
    country: 'Netherlands',
    circuit: 'Circuit Zandvoort',
    date: '23 Aug',
    dateRange: '21–23 Aug',
    sprint: true,
    completed: true,
    calledOff: false,
    meeting_key: 1292,
    lat: 52.3888,
    lon: 4.5409,
    weekendStartISO: '2026-08-21',
    timezone: 'Europe/Amsterdam',
    sessions: [
      { name: 'Practice 1',        date: '2026-08-21T10:30:00.000Z', duration: 60  },
      { name: 'Sprint Qualifying', date: '2026-08-21T14:30:00.000Z', duration: 44  },
      { name: 'Sprint',            date: '2026-08-22T10:00:00.000Z', duration: 60  },
      { name: 'Qualifying',        date: '2026-08-22T14:00:00.000Z', duration: 60  },
      { name: 'Race',              date: '2026-08-23T13:00:00.000Z', duration: 120 },
    ],
  },
  {
    round: 13,
    name: 'Italy',
    flag: 'it',
    country: 'Italy',
    circuit: 'Autodromo Nazionale Monza',
    date: '6 Sep',
    dateRange: '4–6 Sep',
    sprint: false,
    completed: true,
    calledOff: false,
    meeting_key: 1293,
    lat: 45.6156,
    lon: 9.2811,
    weekendStartISO: '2026-09-04',
    timezone: 'Europe/Rome',
    sessions: [
      { name: 'Practice 1', date: '2026-09-04T10:30:00.000Z', duration: 60  },
      { name: 'Practice 2', date: '2026-09-04T14:00:00.000Z', duration: 60  },
      { name: 'Practice 3', date: '2026-09-05T10:30:00.000Z', duration: 60  },
      { name: 'Qualifying', date: '2026-09-05T14:00:00.000Z', duration: 60  },
      { name: 'Race',       date: '2026-09-06T13:00:00.000Z', duration: 120 },
    ],
  },
  {
    round: 14,
    name: 'Madrid',
    flag: 'es',
    country: 'Spain',
    circuit: 'Madring Street Circuit',
    date: '13 Sep',
    dateRange: '11–13 Sep',
    sprint: false,
    completed: true,
    calledOff: false,
    meeting_key: 1294,
    lat: 40.4168,
    lon: -3.7038,
    weekendStartISO: '2026-09-11',
    timezone: 'Europe/Madrid',
    sessions: [
      { name: 'Practice 1', date: '2026-09-11T11:30:00.000Z', duration: 60  },
      { name: 'Practice 2', date: '2026-09-11T15:00:00.000Z', duration: 60  },
      { name: 'Practice 3', date: '2026-09-12T10:30:00.000Z', duration: 60  },
      { name: 'Qualifying', date: '2026-09-12T14:00:00.000Z', duration: 60  },
      { name: 'Race',       date: '2026-09-13T13:00:00.000Z', duration: 120 },
    ],
  },
  {
    round: 15,
    name: 'Azerbaijan',
    flag: 'az',
    country: 'Azerbaijan',
    circuit: 'Baku City Circuit',
    date: '26 Sep',
    dateRange: '24–26 Sep',
    sprint: false,
    completed: true,
    calledOff: false,
    meeting_key: 1295,
    lat: 40.3725,
    lon: 49.8533,
    weekendStartISO: '2026-09-24',
    timezone: 'Asia/Baku',
    sessions: [
      { name: 'Practice 1', date: '2026-09-24T08:30:00.000Z', duration: 60  },
      { name: 'Practice 2', date: '2026-09-24T12:00:00.000Z', duration: 60  },
      { name: 'Practice 3', date: '2026-09-25T08:30:00.000Z', duration: 60  },
      { name: 'Qualifying', date: '2026-09-25T12:00:00.000Z', duration: 60  },
      { name: 'Race',       date: '2026-09-26T11:00:00.000Z', duration: 120 },
    ],
  },
  {
    // Reinstated after the April cancellation; relocated to Sepang. First
    // F1 race at Sepang since the 2017 Malaysian Grand Prix. Retains the
    // Bahrain Grand Prix name, with Bahrain funding the event. Officially
    // the Formula 1 Gulf Air Bahrain Grand Prix in Malaysia. Forms a
    // triple-header with Azerbaijan and Singapore.
    // Circuit length, lap count, corner count and session start times are
    // not yet verified — left out rather than invented.
    round: 16,
    name: 'Bahrain',
    flag: 'my',
    country: 'Malaysia',
    circuit: 'Sepang International Circuit',
    date: '4 Oct',
    dateRange: '2–4 Oct',
    sprint: false,
    completed: true,
    calledOff: false,
    lat: 2.7608,
    lon: 101.7379,
    weekendStartISO: '2026-10-02',
    timezone: 'Asia/Kuala_Lumpur',
    sessions: [
      { name: 'Practice 1', date: '2026-10-02T04:30:00.000Z', duration: 60  },
      { name: 'Practice 2', date: '2026-10-02T08:00:00.000Z', duration: 60  },
      { name: 'Practice 3', date: '2026-10-03T04:30:00.000Z', duration: 60  },
      { name: 'Qualifying', date: '2026-10-03T08:00:00.000Z', duration: 60  },
      { name: 'Race',       date: '2026-10-04T07:00:00.000Z', duration: 120 },
    ],
  },
  {
    round: 17,
    name: 'Singapore',
    flag: 'sg',
    country: 'Singapore',
    circuit: 'Marina Bay Street Circuit',
    date: '11 Oct',
    dateRange: '9–11 Oct',
    sprint: true,
    completed: true,
    calledOff: false,
    meeting_key: 1296,
    lat: 1.2914,
    lon: 103.8639,
    weekendStartISO: '2026-10-09',
    timezone: 'Asia/Singapore',
    sessions: [
      { name: 'Practice 1',        date: '2026-10-09T08:30:00.000Z', duration: 60  },
      { name: 'Sprint Qualifying', date: '2026-10-09T12:30:00.000Z', duration: 44  },
      { name: 'Sprint',            date: '2026-10-10T09:00:00.000Z', duration: 60  },
      { name: 'Qualifying',        date: '2026-10-10T13:00:00.000Z', duration: 60  },
      { name: 'Race',              date: '2026-10-11T12:00:00.000Z', duration: 120 },
    ],
  },
  {
    round: 18,
    name: 'United States',
    flag: 'us',
    country: 'United States',
    circuit: 'Circuit of the Americas',
    date: '25 Oct',
    dateRange: '23–25 Oct',
    sprint: false,
    completed: true,
    calledOff: false,
    meeting_key: 1297,
    lat: 30.1328,
    lon: -97.6411,
    weekendStartISO: '2026-10-23',
    timezone: 'America/Chicago',
    sessions: [
      { name: 'Practice 1', date: '2026-10-23T17:30:00.000Z', duration: 60  },
      { name: 'Practice 2', date: '2026-10-23T21:00:00.000Z', duration: 60  },
      { name: 'Practice 3', date: '2026-10-24T17:30:00.000Z', duration: 60  },
      { name: 'Qualifying', date: '2026-10-24T21:00:00.000Z', duration: 60  },
      { name: 'Race',       date: '2026-10-25T20:00:00.000Z', duration: 120 },
    ],
  },
  {
    round: 19,
    name: 'Mexico',
    flag: 'mx',
    country: 'Mexico',
    circuit: 'Autodromo Hermanos Rodriguez',
    date: '1 Nov',
    dateRange: '30 Oct–1 Nov',
    sprint: false,
    completed: true,
    calledOff: false,
    meeting_key: 1298,
    lat: 19.4042,
    lon: -99.0907,
    weekendStartISO: '2026-10-30',
    timezone: 'America/Mexico_City',
    sessions: [
      { name: 'Practice 1', date: '2026-10-30T18:30:00.000Z', duration: 60  },
      { name: 'Practice 2', date: '2026-10-30T22:00:00.000Z', duration: 60  },
      { name: 'Practice 3', date: '2026-10-31T17:30:00.000Z', duration: 60  },
      { name: 'Qualifying', date: '2026-10-31T21:00:00.000Z', duration: 60  },
      { name: 'Race',       date: '2026-11-01T20:00:00.000Z', duration: 120 },
    ],
  },
  {
    round: 20,
    name: 'Brazil',
    flag: 'br',
    country: 'Brazil',
    circuit: 'Autodromo Jose Carlos Pace',
    date: '8 Nov',
    dateRange: '6–8 Nov',
    sprint: false,
    completed: true,
    calledOff: false,
    meeting_key: 1299,
    lat: -23.7036,
    lon: -46.6997,
    weekendStartISO: '2026-11-06',
    timezone: 'America/Sao_Paulo',
    sessions: [
      { name: 'Practice 1', date: '2026-11-06T15:30:00.000Z', duration: 60  },
      { name: 'Practice 2', date: '2026-11-06T19:00:00.000Z', duration: 60  },
      { name: 'Practice 3', date: '2026-11-07T14:30:00.000Z', duration: 60  },
      { name: 'Qualifying', date: '2026-11-07T18:00:00.000Z', duration: 60  },
      { name: 'Race',       date: '2026-11-08T17:00:00.000Z', duration: 120 },
    ],
  },
  {
    round: 21,
    name: 'Las Vegas',
    flag: 'us',
    country: 'United States',
    circuit: 'Las Vegas Strip Circuit',
    date: '21 Nov',
    dateRange: '19–21 Nov',
    sprint: false,
    completed: true,
    calledOff: false,
    meeting_key: 1300,
    lat: 36.1699,
    lon: -115.1398,
    weekendStartISO: '2026-11-19',
    timezone: 'America/Los_Angeles',
    sessions: [
      { name: 'Practice 1', date: '2026-11-20T00:30:00.000Z', duration: 60  },
      { name: 'Practice 2', date: '2026-11-20T04:00:00.000Z', duration: 60  },
      { name: 'Practice 3', date: '2026-11-21T00:30:00.000Z', duration: 60  },
      { name: 'Qualifying', date: '2026-11-21T04:00:00.000Z', duration: 60  },
      { name: 'Race',       date: '2026-11-22T04:00:00.000Z', duration: 120 },
    ],
  },
  {
    round: 22,
    name: 'Qatar',
    flag: 'qa',
    country: 'Qatar',
    circuit: 'Lusail International Circuit',
    date: '29 Nov',
    dateRange: '27–29 Nov',
    sprint: false,
    completed: true,
    calledOff: false,
    meeting_key: 1301,
    lat: 25.4900,
    lon: 51.4500,
    weekendStartISO: '2026-11-27',
    timezone: 'Asia/Qatar',
    sessions: [
      { name: 'Practice 1', date: '2026-11-27T13:30:00.000Z', duration: 60  },
      { name: 'Practice 2', date: '2026-11-27T17:00:00.000Z', duration: 60  },
      { name: 'Practice 3', date: '2026-11-28T14:30:00.000Z', duration: 60  },
      { name: 'Qualifying', date: '2026-11-28T18:00:00.000Z', duration: 60  },
      { name: 'Race',       date: '2026-11-29T16:00:00.000Z', duration: 120 },
    ],
  },
  {
    round: 23,
    name: 'Abu Dhabi',
    flag: 'ae',
    country: 'United Arab Emirates',
    circuit: 'Yas Marina Circuit',
    date: '6 Dec',
    dateRange: '4–6 Dec',
    sprint: false,
    completed: true,
    calledOff: false,
    meeting_key: 1302,
    lat: 24.4672,
    lon: 54.6031,
    weekendStartISO: '2026-12-04',
    timezone: 'Asia/Dubai',
    sessions: [
      { name: 'Practice 1', date: '2026-12-04T09:30:00.000Z', duration: 60  },
      { name: 'Practice 2', date: '2026-12-04T13:00:00.000Z', duration: 60  },
      { name: 'Practice 3', date: '2026-12-05T10:30:00.000Z', duration: 60  },
      { name: 'Qualifying', date: '2026-12-05T14:00:00.000Z', duration: 60  },
      { name: 'Race',       date: '2026-12-06T13:00:00.000Z', duration: 120 },
    ],
  },
]

// ─── Dynamic current-race computation ────────────────────────────────────────

const SESSION_SHORT: Record<string, string> = {
  'Practice 1':        'FP1',
  'Practice 2':        'FP2',
  'Practice 3':        'FP3',
  'Sprint Qualifying': 'SQ',
  'Sprint':            'SPR',
  'Qualifying':        'QUAL',
  'Race':              'RACE',
}

function buildRaceFromCalendar(cal: typeof SEASON_CALENDAR[0], now: Date): Race {
  const sessions: Session[] = (cal.sessions ?? []).map(s => {
    const d = new Date(s.date)
    const sessionEndMs = d.getTime() + s.duration * 60_000

    const utcH = d.getUTCHours().toString().padStart(2, '0')
    const utcM = d.getUTCMinutes().toString().padStart(2, '0')

    const localFmt = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit', minute: '2-digit', timeZone: cal.timezone, hour12: false,
    })
    const localParts = localFmt.formatToParts(d)
    const lH = localParts.find(p => p.type === 'hour')?.value ?? '00'
    const lM = localParts.find(p => p.type === 'minute')?.value ?? '00'

    const tzAbbr = new Intl.DateTimeFormat('en-US', {
      timeZone: cal.timezone, timeZoneName: 'short',
    }).formatToParts(d).find(p => p.type === 'timeZoneName')?.value ?? ''

    const dateParts = new Intl.DateTimeFormat('en-GB', {
      weekday: 'short', day: 'numeric', month: 'short', timeZone: cal.timezone,
    }).formatToParts(d)
    const weekday = dateParts.find(p => p.type === 'weekday')?.value ?? ''
    const day     = dateParts.find(p => p.type === 'day')?.value ?? ''
    const month   = dateParts.find(p => p.type === 'month')?.value ?? ''

    return {
      name:      s.name,
      short:     SESSION_SHORT[s.name] ?? s.name.slice(0, 4).toUpperCase(),
      date:      `${weekday} ${day} ${month}`,
      dateISO:   s.date,
      timeUTC:   `${utcH}:${utcM} UTC`,
      timeLocal: `${lH}:${lM} ${tzAbbr}`,
      completed: now.getTime() > sessionEndMs,
      duration:  s.duration,
    }
  })

  return {
    round:     cal.round,
    name:      RACE_FULL_NAMES[cal.name] ?? cal.name,
    shortName: cal.name,
    circuit:   cal.circuit,
    country:   cal.country,
    flag:      cal.flag,
    isSprint:  cal.sprint,
    timezone:  cal.timezone,
    dateRange: cal.dateRange,
    sessions,
  }
}

/**
 * Returns whichever race should currently be shown.
 * Advances to the next round 12 hours after the Race session ends.
 * Falls back to the last race in the calendar.
 */
export function computeCurrentRace(now: Date = new Date()): Race {
  const TWELVE_H_MS = 12 * 60 * 60 * 1_000
  for (const cal of SEASON_CALENDAR) {
    if (cal.calledOff || cal.completed || !cal.sessions?.length) continue
    const raceSesh = cal.sessions.find(s => s.name === 'Race')
    if (!raceSesh) continue
    const raceEndMs = new Date(raceSesh.date).getTime() + raceSesh.duration * 60_000
    if (now.getTime() <= raceEndMs + TWELVE_H_MS) return buildRaceFromCalendar(cal, now)
  }
  return CURRENT_RACE
}
