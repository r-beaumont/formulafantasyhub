# FORMULAHUB.LIVE — CLAUDE CODE STANDING INSTRUCTIONS

This file is read automatically by Claude Code at the start of every session.
All rules below apply to every task unless explicitly overridden in the prompt.

---

## PROJECT CONTEXT

Rob Beaumont is the official F1 Fantasy columnist for formula1.com and a leading F1 Fantasy content creator (YouTube: @formulafantasyhub, X: @F_FantasyHub). He is building formulahub.live — a freemium F1 data, analysis and fantasy strategy platform.

- **Repo:** github.com/r-beaumont/formulafantasyhub (master branch, Vercel watches main)
- **Local path:** C:\Users\rober\OneDrive\Documents\formulafantasyhub
- **Live site:** formulahub.live

---

## TECH STACK

- Framework: Next.js 14 with TypeScript
- Styling: `app/site-2027.css` is the stylesheet for the 2027 design — every rule in it is scoped under the `.fh27` wrapper. Pages still on the 2026 design keep their inline styles. Never use Tailwind classes anywhere
- Hosting: Vercel (watches main branch)
- Version control: GitHub
- Shared components: `components/ui/CardHeader.tsx`, `components/ui/Flag.tsx`, `components/racehub/CircuitMap.tsx` (mode `"draw"` for Race Hub, `"loop"` for Home)
- Shared page frame (2027): `components/frame2027/Frame2027.tsx` renders the header, nav, ticker and footer and is applied once in `app/layout.tsx`. Pages must not render their own header or footer

---

## DESIGN SYSTEM

- Background: #080C10
- Card surface: #0E1318
- Red accent: #E8002D
- Fonts: Archivo (headings and numbers, loaded with the `wdth` axis so headings render condensed) and DM Sans (body), both loaded with `next/font/google` in `app/layout.tsx` and used through `var(--font-archivo)` and `var(--font-dm-sans)`. Bebas Neue and JetBrains Mono remain only for pages still on the 2026 design
- Chip colours: 3x Boost #00C851 | Limitless #00A8FF | No Negative #9B59B6 | Wildcard #E8002D | Autopilot #00E5CC | Final Fix #FFD700
- Team-colour gradient convention on driver/team rows: `linear-gradient(90deg, color-mix(in srgb, var(--tc) 10%, transparent), transparent 45%)` at rest, `color-mix(in srgb, var(--tc) 26%, transparent), transparent 70%` on hover

---

## DEPLOYMENT RULES

- Always push to both branches: `git push origin master && git push origin main`
- Every task must end with: `npx tsc --noEmit` → `npm run build` → `git add -A` → `git commit` → `git push origin master && git push origin main`
- A task is not complete until Vercel shows green and changes are confirmed live
- Never report a task as done after only editing files — it must be built and deployed
- Pages that depend on the current race set `export const revalidate = 3600` so Next rebuilds them hourly on the server rather than serving a round frozen at the last deploy

---

## TERMINOLOGY — NEVER USE THESE

| Never use | Always use instead |
|---|---|
| tools (re: F1 Fantasy) | features / options |
| captain / captaincy | 2x Boost driver / 2x Boost |
| Turbo Driver | 2x Boost Driver |
| DRS Boost | 2x Boost |
| Fantasy Guide | Chip Overview |
| Statistics | Standings |
| Strategy Hub / Latest Articles | Latest News |
| Paddock Briefing | Insider Briefing |
| Paddock Access | Exclusive Insights |

### Race naming

- Full race name everywhere in page content: "{Country} Grand Prix" (the official name, e.g. "Bahrain Grand Prix", "Italian Grand Prix"). Never "GP" in body text, headings, cards, tables or page titles.
- Short form (country only, e.g. "Bahrain") ONLY where space forces it: the ticker, the nav race badge and the Race Hub round chips.
- Round 16 is the "Bahrain Grand Prix". Malaysia belongs to the venue, not the race name: the circuit displays as "Sepang International Circuit, Malaysia". "Bahrain Grand Prix in Malaysia" must never appear as a race name.
- `lib/raceNaming.ts` is the only place race names are formatted — use `raceFullName(round)`, `raceShortName(round)` and `raceCircuitLabel(round)`. Never build a race name by hand (no `${name} Grand Prix`, no " GP", no hardcoded names). The underlying official names live in `RACE_FULL_NAMES` in `lib/races.ts`.

---

## 2027 SEASON DATA (`data/2027`)

The 2027 season is read only through `lib/season2027.ts`. Never read the JSON files directly from a page and never hardcode 2027 facts.

| File | What it holds |
|---|---|
| `calendar.json` | 24 rounds. `start` is the first day of the weekend (a Thursday in Las Vegas). `sessions` is filled in by the automatic update. `map` is the circuit path for a 400 x 260 viewBox |
| `circuits.json` | Keyed by round: records, last winner, track speed, overtakes and DNFs 2023 to 2026, grid importance |
| `pitwall.json` | Keyed by round. `lv` is downforce 1 (low) to 5 (high). Rounds 9 (Portugal) and 17 (Turkish) have no entry on purpose |
| `grid.json` | The 22 drivers and 11 teams, with colours, flags and numbers |
| `insights.json` | F1 Fantasy Insights tables, overtaking difficulty, rain risk and `allCircuitAverage` |
| `driver-history.json` | Per driver, per circuit career history |
| `fantasy.json` | Chip copy and the scoring tables |
| `seasons/2016.json` to `2026.json` | Finished seasons, loaded only when that year is chosen. `note` explains a team total that differs from its results (2018 and 2020) |
| `results-2027.json` | Finished 2027 rounds, filled in by the automatic update. Empty until round 1 |

**2027 calendar:** 24 rounds, Bahrain Grand Prix (Round 1, 12 to 14 March 2027) to Abu Dhabi Grand Prix (Round 24, 10 to 12 December 2027). Sprint weekends: Bahrain, Australian, Japanese, Canadian, Monaco, British, Italian, Brazilian (Sao Paulo), Qatar and Abu Dhabi. Race names come from the `full` field in `calendar.json` and are never built by hand.

**2027 grid:** 22 drivers and 11 teams, from `grid.json` via `getGrid()`. Never show any other number.

### Automatic updates

`.github/workflows/auto-update-2027.yml` runs `scripts/update-2027.mjs` every hour on GitHub. It fills in session times, sprint results and race results, commits them and pushes to `main` and `master`. Nobody needs to add these by hand.

- F1DB (CC BY 4.0) supplies the data. OpenF1 is only a second opinion and nothing from it is stored. OpenF1 is free for non-commercial use only, so get its permission before the site charges for anything.
- A change is published only when both agree, all 22 cars are listed and the points match the site's own scoring. Finished rounds are re-checked all season for late penalties.
- Anything else is held back and opens a GitHub issue labelled `auto-update`, which emails Rob. The issue closes itself once the problem has gone.
- **Always `git pull` before starting work, and never use `--force`.** The automatic commits arrive between sessions and a forced push would wipe them.
- It never touches articles, Pitwall, overtakes, DNFs or circuit records.

### Adding a 2027 result by hand

Only needed when an issue says a result was held back. Add the round to `data/2027/results-2027.json`, keyed by round number, after checking it against the official FIA classification. Points are always calculated, never typed in. If F1DB still disagrees afterwards the issue stays open, but the hand-typed result is never overwritten until both sources agree.

```json
{ "1": { "pole": "Driver Name",
         "sprint": [{ "driver": "Full Name", "team": "Team", "grid": 1, "position": 1, "time": "30:12.345" }],
         "race":   [{ "driver": "Full Name", "team": "Team", "grid": 1, "position": 1, "time": "1:31:44.742" }] } }
```

- `driver` and `team` must match `grid.json` exactly. `position` is a number, or `"DNF"`, `"DNS"`, `"DSQ"` or `"NC"`. `grid` is a number, `"PL"` for the pit lane, or `null`.
- A stand-in who is not in `grid.json` also needs `flag`, `code` and `number` on their row.
- `standings2027()` scores it: race 25-18-15-12-10-8-6-4-2-1, sprint 8-7-6-5-4-3-2-1, ties broken by countback on Grand Prix finishes.
- `homeStandings()` shows the final 2026 table while the file is empty and switches to 2027 as soon as the first round is in. No code change is needed to switch it over.
- `nextRound()` moves on 12 hours after the Race session ends, or, while session times are unknown, at 12:00 UTC on the Monday after the race.

---

## 2026 DRIVER GRID (22 DRIVERS — 11 TEAMS)

| Driver | Team |
|---|---|
| Max Verstappen | Red Bull |
| Isack Hadjar | Red Bull |
| Charles Leclerc | Ferrari |
| Lewis Hamilton | Ferrari |
| George Russell | Mercedes |
| Kimi Antonelli | Mercedes |
| Lando Norris | McLaren |
| Oscar Piastri | McLaren |
| Fernando Alonso | Aston Martin |
| Lance Stroll | Aston Martin |
| Pierre Gasly | Alpine |
| Franco Colapinto | Alpine |
| Alexander Albon | Williams |
| Carlos Sainz | Williams |
| Esteban Ocon | Haas |
| Oliver Bearman | Haas |
| Liam Lawson | Racing Bulls |
| Arvid Lindblad | Racing Bulls |
| Nico Hulkenberg | Audi |
| Gabriel Bortoleto | Audi |
| Sergio Perez | Cadillac |
| Valtteri Bottas | Cadillac |

There are always exactly 22 drivers. Never show 20, 24 or any other number.

Price floor: $3.0m. Price ceiling: $34.0m. Prices are dynamic — always verify before content creation.

---

## 2026 CALENDAR

23 active rounds total. Saudi Arabia is cancelled — do not show as an active round. Bahrain was cancelled in April and reinstated as Round 16, relocated to Sepang International Circuit, Malaysia, 2-4 October 2026. Officially the Formula 1 Gulf Air Bahrain Grand Prix in Malaysia. Standard weekend, not a sprint. Flag code 'my'.

**Sprint weekends:** China, Miami, Canada, Britain, Netherlands, Singapore

Sprint weekend session order: FP1, Sprint Qualifying, Sprint Race, Qualifying, Race. No FP2 or FP3 on sprint weekends.

**Team lock deadlines:**
- Standard weekends: Qualifying start
- Sprint weekends: Sprint Race start (NOT Sprint Qualifying)

**Lock deadline label on homepage widget must be dynamic:**
- Standard weekend: "Lineups Lock at Qualifying"
- Sprint weekend: "Lineups Lock at Sprint Race"

---

## QUALIFYING FORMAT (22-DRIVER GRID)

| Segment | Drivers | Eliminated | Remaining |
|---|---|---|---|
| Q1 | All 22 | 6 eliminated | 16 remain |
| Q2 | 16 | 6 eliminated | 10 remain |
| Q3 | 10 | Final classification | 10 drivers |

**Race Hub qualifying display rules:**
- Q1 column: all 22 drivers
- Q2 column: 16 drivers only
- Q3 column: 10 drivers only
- Any driver who progresses to Q2 must have their Q1 time shown
- Any driver who progresses to Q3 must have Q1 and Q2 times shown
- A driver knocked out in Q1 has only a Q1 time
- A driver knocked out in Q2 has Q1 and Q2 times
- Sprint Qualifying follows the same logic: SQ1 (22), SQ2 (16), SQ3 (10)

---

## DATA RULES

- All 2026 and earlier session data must come from `lib/raceResults.ts` as the single source of truth — never hardcode stats in page components
- All 2027 data must be read through `lib/season2027.ts`, the only way pages reach `data/2027`. It runs on the server, caches each file on first use and hands the browser only the fields a page shows. `lib/raceResults.ts` and `lib/seasonStats.ts` are the untouched 2026 archive
- Circuit maps live in `lib/circuitMaps.ts` and `public/circuits/`, generated from the MIT-licensed bacinger/f1-circuits dataset — the licence file `public/circuits/LICENSE.txt` must stay
- All season stats must be calculated dynamically from `calculateSeasonStats()` in `lib/seasonStats.ts`
- Stats must reconcile across all tabs and pages — standings, F1 Fantasy leaderboard, performance leaderboard and season overview must always show identical values
- Every practice session must show all 22 drivers — use "NO TIME SET" for any driver without a time, never omit them
- Before adding any F1 results data, verify against official FIA classification documents — never estimate or approximate
- Never fabricate lap times or race data under any circumstances

---

## OPENF1 API

- Base URL: https://api.openf1.org/v1
- All fetch calls must use `cache: 'no-store'` to prevent Next.js caching stale responses
- Poll every 15 seconds during active or recently concluded sessions (within 2 hours of session end)
- Clear setInterval on component unmount to prevent memory leaks
- 10–30 second delay on free tier is acceptable

**2026 Meeting Keys:**
- Australia R1: 1279
- China R2: 1280
- Japan R3: 1281
- Subsequent races R4+: 1284 through 1302 in round order

**Other APIs:**
- Open-Meteo (weather)
- YouTube Data API (channel: @formulafantasyhub) — the feed route reads the server-side `YOUTUBE_API_KEY`; `NEXT_PUBLIC_GOOGLE_API_KEY` is referrer-restricted and cannot be used server-side

---

## LIVE TIMING RULES

- LIVE indicator: pulsing red dot + text "LIVE" using #E8002D when polling is active
- FINAL indicator: static text label when session has concluded
- FP1/FP2/FP3: show fastest lap per driver — minimum lap_duration across all laps, never average
- Qualifying: Q1 shows 22 drivers, Q2 shows 16, Q3 shows 10 — drivers progressing must have all earlier segment times populated
- Race/Sprint: fetch position and interval data — show final classified position, driver name, team and gap to leader

---

## FORMATTING & DISPLAY RULES

- Driver names: always sentence case full first and last name — "Kimi Antonelli" not "ANTONELLI" or "K. Antonelli"
- Team names in results tables: "Red Bull" not "Red Bull Racing", "Haas" not "Haas F1 Team"
- All session result tables: fixed column widths, `whiteSpace: 'nowrap'` on driver and team name cells
- Tables wrapped in `overflowX: 'auto'` containers for mobile scrolling
- 2027 design: style through `app/site-2027.css` under the `.fh27` wrapper. 2026 pages keep their inline styles. Never use Tailwind classes anywhere

---

## NAVIGATION ORDER

Desktop and mobile nav must always be, in this order:
**Home, Race Hub, Calendar, F1 Fantasy, Standings, News, Videos, About**

The order lives in `components/frame2027/nav.ts`. On a phone the nav scrolls sideways; there is no hamburger menu in the 2027 design.

---

## FLAG DISPLAY

- Never use flag emojis anywhere on the site — they render as two-letter codes on Windows
- All flags must use the flag-icons CSS library: class `fi fi-[country code]`
- Import flag-icons CSS globally in the root layout file
- Flag span style: `width: 1.2em; border-radius: 2px`

---

## F1 FANTASY PAGE RULES

- Chips cannot be used simultaneously
- "Once activated, cannot be reversed" belongs ONLY in the chip overview intro paragraph — never inside individual chip cards
- 3x Boost assigns to TWO drivers — one scores 3x, one scores 2x. Never describe as applying to one driver only
- Autopilot reassigns the 2x Boost to the highest-scoring driver — it does not pick the team
- Sprint DNF/NC penalty: -10 points (2026 rule — changed from -20 in 2025)
- Race DNF/NC penalty: -20 points
- Transfers calculated on a net basis between Grands Prix

---

## CALENDAR PAGE RULES

- Collapsed accordion — each race collapsed by default
- Japan R3 auto-expanded on load as next upcoming race, smooth scroll to it
- Opening one row closes the previously open row
- Sprint weekend rows show a small "Sprint" badge when collapsed
- Status badges: completed races show winner (e.g. "Russell WIN"), upcoming show "Upcoming", cancelled show "Cancelled"
- Race name uses Bebas Neue in both collapsed and expanded states
- Expanded state uses #0E1318 background and #E8002D accent
- CSS transition for open/close — no JS animation library

---

## HOMEPAGE WIDGET RULES

- Session times show the corresponding day of the week underneath each time
- Day label updates when switching between Track and Local time
- All three tile headers (Current Race Weekend, F1 Fantasy Team Lock Deadline, Weather) must be exactly the same height
- "Race Hub →", "More F1 Fantasy →" and "Full Forecast →" must be identical in font, size, weight and colour, aligned at the same vertical position across all three tiles
- Fantasy Performance Tracker tile emoji: 🎯
- Weather tile has a blue (#00BFFF) band along the top edge, matching the red band on Current Race Weekend and yellow on Lock Deadline
- "Full Forecast →" link colour: #00BFFF

---

## ARTICLE & CONTENT RULES

- All content tagged as either "F1 Fantasy" or "F1" — never "Articles"
- New article titles must use the full "{Country} Grand Prix" form (e.g. "Race Week Preview: Bahrain Grand Prix") — never "GP". Slugs keep their existing `-gp-` form and are never changed after publishing
- Section page is called "News" not "Articles" everywhere
- Weekly watchlist format: 2 buys, 2 holds, 2 sells — driver name on its own line as a heading, paragraph of reasoning underneath
- Chip section in articles: "The Chips" (not "Chip Watch")
- Watchlist section: "The Weekly Watchlist" (not "Weekly Watchlist")
- Never include driver prices in articles — prices change weekly
- Three live articles only: Australia preview (5 Mar 2026), China preview (20 Mar 2026), Japan preview (27 Mar 2026)

---

## 2026 OFFICIAL F1 FANTASY SCORING

### Qualifying — Driver
| Result | Points |
|---|---|
| Pole position | 10 |
| 2nd | 9 |
| 3rd | 8 |
| 4th | 7 |
| 5th | 6 |
| 6th | 5 |
| 7th | 4 |
| 8th | 3 |
| 9th | 2 |
| 10th | 1 |
| 11th–22nd | 0 |
| NC / DSQ / No time set | -5 |

### Qualifying — Constructor Bonuses
| Outcome | Points |
|---|---|
| Neither driver reaches Q2 | -1 |
| One driver reaches Q2 | 1 |
| Both drivers reach Q2 | 3 |
| One driver reaches Q3 | 5 |
| Both drivers reach Q3 | 10 |
| Disqualified driver | -5 per driver |

### Sprint — Driver
| Result | Points |
|---|---|
| 1st | 8 |
| 2nd | 7 |
| 3rd | 6 |
| 4th | 5 |
| 5th | 4 |
| 6th | 3 |
| 7th | 2 |
| 8th | 1 |
| 9th–22nd | 0 |
| DNF / DSQ / NC | -10 |
| Fastest Lap | 5 |
| Positions gained | +1 per position |
| Positions lost | -1 per position |
| Overtakes made | +1 per overtake |

Constructor sprint: combined driver total. Disqualified driver: -10 per driver.

### Race — Driver
| Result | Points |
|---|---|
| 1st | 25 |
| 2nd | 18 |
| 3rd | 15 |
| 4th | 12 |
| 5th | 10 |
| 6th | 8 |
| 7th | 6 |
| 8th | 4 |
| 9th | 2 |
| 10th | 1 |
| 11th–22nd | 0 |
| DNF / DSQ / NC | -20 |
| Fastest Lap | 10 |
| Driver of the Day | 10 (driver only) |
| Positions gained | +1 per position |
| Positions lost | -1 per position |
| Overtakes made | +1 per overtake |

### Race — Constructor Pit Stop Points
| Pit stop time | Points |
|---|---|
| Over 3.0s | 0 |
| 2.50–2.99s | 2 |
| 2.20–2.49s | 5 |
| 2.00–2.19s | 10 |
| Under 2.0s | 20 |
| Fastest pit stop bonus | 5 |
| New world record (current 1.8s, McLaren Qatar 2023) | 15 bonus |
| Disqualified driver | -20 per driver |

Team management: exceeding free transfer allowance = -10 per additional transfer.

---

## COMPLETED 2026 RESULTS

### Australia R1 — 7 March 2026 (Standard Weekend)
- **Race:** Russell P1, Antonelli P2, Leclerc P3, Hamilton P4, Norris P5, Verstappen P6, Bearman P7, Lindblad P8, Bortoleto P9, Gasly P10 — Stroll NC, Alonso DNF, Bottas DNF, Hadjar DNF, Piastri DNS, Hulkenberg DNS
- **Qualifying:** Russell P1 — 1:18.518 (only verified time — all others are approximate placeholders)

### China R2 — 23 March 2026 (Sprint Weekend)
- **Sprint Race:** Russell P1, Leclerc P2, Hamilton P3, Norris P4, Antonelli P5, Piastri P6
- **Race:** Antonelli P1 (1:33:15.607), Russell P2, Hamilton P3, Leclerc P4, Bearman P5, Gasly P6, Lawson P7, Hadjar P8, Sainz P9, Colapinto P10 — Verstappen DNF, Alonso DNF, Stroll DNF, Piastri DNS, Norris DNS, Bortoleto DNS, Albon DNS
- **Qualifying:** Antonelli P1 — 1:32.064 (only verified time — all others are approximate placeholders)

### Championship Standings After Round 2
- **Drivers:** Russell 51pts, Antonelli 47pts, Leclerc 34pts, Hamilton 33pts
- **Constructors:** Mercedes 98pts, Ferrari 67pts

---

## CIRCUIT OVERTAKING DATA (2023–2025)

| Circuit | 2023 | 2024 | 2025 |
|---|---|---|---|
| Monaco | 36 | 17 | 4 |
| Australia | 74 | 35 | 45 |
| Japan | 81 | 85 | 28 |
| Silverstone | 50 | 55 | 58 |
| Hungary | 51 | 65 | 69 |
| Zandvoort | 240* | 73 | 70 |
| Belgium | 95 | 58 | 49 |
| Singapore | 85 | 62 | 58 |
| Qatar | 108 | 81 | 41 |
| Las Vegas | 181 | 109 | 34 |
| Abu Dhabi | 113 | 96 | 125 |
| Monza | 49 | 71 | 47 |
| Baku | 50 | 66 | 55 |
| Canada | 46 | 83 | 75 |
| Spain/Barcelona | 107 | 86 | 78 |
| Austria | 105 | 85 | 81 |
| Miami | 94 | 93 | 80 |
| China | — | 102 | 72 |
| Mexico | 121 | 87 | 97 |
| Brazil | 69 | 70 | 96 |
| Austin (COTA) | 78 | 86 | 71 |
| Bahrain | 80 | 66 | 130 |

*2023 Zandvoort was affected by wet conditions — outlier, not representative.

**Overtaking classification:**
- Very High: Las Vegas, Spa, Monza, Baku, COTA, Interlagos, Abu Dhabi, Bahrain, Mexico
- Medium: Shanghai, Suzuka, Silverstone, Singapore, Mexico City, Lusail, Austria, Miami, Barcelona
- Low (qualifying-dependent): Hungaroring, Zandvoort (dry conditions), Monaco, Australia, Qatar, Belgium

Note: 2026 regulations are expected to increase on-track overtaking across all circuits.

---

## ARTICLE THUMBNAIL RULES

Each article in `lib/articles.ts` has an optional `thumbnailImage` field pointing to a file in `/public/`. When set, this image is used as the card and hero background instead of the CSS gradient in `thumbnail`. The `thumbnailBg` overlay and centred flag icon are always rendered on top of whichever background is active.

**Thumbnail image assignments by article type:**

| Article type | thumbnailImage |
|---|---|
| Race Preview | `/thumbnail-race-preview.png` |
| Technical Upgrades | `/thumbnail-upgrades-preview.png` |
| What We Learned / Race Recap | `/thumbnail-what-we-learned.png` |
| Guest Interview | no thumbnailImage — keep gradient |

All thumbnail images must be committed to git in `/public/` before deploying. Untracked files in `/public/` are invisible to Vercel.

---

*End of CLAUDE.md — updated December 2026 for the 2027 redesign*
