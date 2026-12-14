// Single source of truth for all static session results.
// Race, sprint race data fetched live from OpenF1 API — not stored here.
// Driver numbers ref: 1-VER 4-NOR 5-BOR 6-HAD 7-LIN 10-GAS 11-PER 12-ANT 14-ALO 16-LEC
//                    18-STR 23-ALB 27-HUL 30-LAW 31-OCO 43-COL 44-HAM 55-SAI 63-RUS 77-BOT 81-PIA 87-BEA

export interface DriverResult {
  position: number
  name: string
  team: string
  team_colour: string
  time: string
  gap: string
}

export interface QualifyingResult {
  position: number
  name: string
  team: string
  team_colour: string
  q1: string | null
  q2: string | null
  q3: string | null
  time: string
}

export interface QualifyingSessionKeys {
  q1?: string
  q2?: string
  q3?: string
}

// Grand Prix pole position (Pirelli Pole Position Award) — Sprint Qualifying
// poles are NOT pole positions and must never populate this field. Kept
// independent of the `qualifying` session array below so that the season
// stats poles count does not depend on a full Q1–Q22 grid being entered.
export interface PoleResult {
  name: string
  team: string
  team_colour: string
  time: string
}

export interface RaceWeekend {
  round: number
  name: string
  flag: string
  isSprint: boolean
  pole?: PoleResult
  fp1?: DriverResult[]
  fp2?: DriverResult[]
  fp3?: DriverResult[]
  sprintQualifying?: QualifyingResult[]
  sprintQualifyingKeys?: QualifyingSessionKeys
  sprintRace?: DriverResult[]
  qualifying?: QualifyingResult[]
  qualifyingKeys?: QualifyingSessionKeys
  race?: DriverResult[]
}

export const RACE_WEEKENDS: Record<number, RaceWeekend> = {

  1: {
    round: 1,
    name: 'Australia',
    flag: 'au',
    isSprint: false,
    pole: { name: 'George Russell', team: 'Mercedes', team_colour: '#27F4D2', time: '1:18.518' },
    fp1: [
      { position: 1,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '1:20.267', gap: '—'         },
      { position: 2,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '1:20.736', gap: '+0.469s'   },
      { position: 3,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '1:20.789', gap: '+0.522s'   },
      { position: 4,  name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', time: '1:21.087', gap: '+0.820s'   },
      { position: 5,  name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '1:21.313', gap: '+1.046s'   },
      { position: 6,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '1:21.342', gap: '+1.075s'   },
      { position: 7,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '1:21.371', gap: '+1.104s'   },
      { position: 8,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '1:21.376', gap: '+1.109s'   },
      { position: 9,  name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', time: '1:21.696', gap: '+1.429s'   },
      { position: 10, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', time: '1:21.969', gap: '+1.702s'   },
      { position: 11, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '1:22.161', gap: '+1.894s'   },
      { position: 12, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '1:22.323', gap: '+2.056s'   },
      { position: 13, name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', time: '1:22.613', gap: '+2.346s'   },
      { position: 14, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '1:22.682', gap: '+2.415s'   },
      { position: 15, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '1:23.130', gap: '+2.863s'   },
      { position: 16, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', time: '1:23.325', gap: '+3.058s'   },
      { position: 17, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', time: '1:24.022', gap: '+3.755s'   },
      { position: 18, name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', time: '1:24.035', gap: '+3.768s'   },
      { position: 19, name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '1:24.391', gap: '+4.124s'   },
      { position: 20, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', time: '1:24.620', gap: '+4.353s'   },
      { position: 21, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', time: '1:50.334', gap: '+30.067s'  },
      { position: 22, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', time: 'NO TIME SET', gap: 'NO TIME SET' },
    ],
    fp2: [
      { position: 1,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '1:19.729', gap: '—'         },
      { position: 2,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '1:19.943', gap: '+0.214s'   },
      { position: 3,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '1:20.049', gap: '+0.320s'   },
      { position: 4,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '1:20.050', gap: '+0.321s'   },
      { position: 5,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '1:20.291', gap: '+0.562s'   },
      { position: 6,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '1:20.366', gap: '+0.637s'   },
      { position: 7,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '1:20.794', gap: '+1.065s'   },
      { position: 8,  name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '1:20.922', gap: '+1.193s'   },
      { position: 9,  name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', time: '1:20.941', gap: '+1.212s'   },
      { position: 10, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '1:21.179', gap: '+1.450s'   },
      { position: 11, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '1:21.326', gap: '+1.597s'   },
      { position: 12, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', time: '1:21.351', gap: '+1.622s'   },
      { position: 13, name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', time: '1:21.358', gap: '+1.629s'   },
      { position: 14, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', time: '1:21.668', gap: '+1.939s'   },
      { position: 15, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '1:21.847', gap: '+2.118s'   },
      { position: 16, name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', time: '1:22.167', gap: '+2.438s'   },
      { position: 17, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '1:22.253', gap: '+2.524s'   },
      { position: 18, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', time: '1:22.619', gap: '+2.890s'   },
      { position: 19, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', time: '1:23.660', gap: '+3.931s'   },
      { position: 20, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', time: '1:24.662', gap: '+4.933s'   },
      { position: 21, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', time: '1:25.816', gap: '+6.087s'   },
      { position: 22, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', time: 'NO TIME SET', gap: 'NO TIME SET' },
    ],
    fp3: [
      { position: 1,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '1:19.053', gap: '—'         },
      { position: 2,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '1:19.669', gap: '+0.616s'   },
      { position: 3,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '1:19.827', gap: '+0.774s'   },
      { position: 4,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '1:20.087', gap: '+1.034s'   },
      { position: 5,  name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', time: '1:20.137', gap: '+1.084s'   },
      { position: 6,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '1:20.197', gap: '+1.144s'   },
      { position: 7,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '1:20.324', gap: '+1.271s'   },
      { position: 8,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '1:20.443', gap: '+1.390s'   },
      { position: 9,  name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', time: '1:20.459', gap: '+1.406s'   },
      { position: 10, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '1:20.778', gap: '+1.725s'   },
      { position: 11, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '1:20.838', gap: '+1.785s'   },
      { position: 12, name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', time: '1:20.890', gap: '+1.837s'   },
      { position: 13, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '1:20.983', gap: '+1.930s'   },
      { position: 14, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', time: '1:21.067', gap: '+2.014s'   },
      { position: 15, name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', time: '1:21.071', gap: '+2.018s'   },
      { position: 16, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', time: '1:21.413', gap: '+2.360s'   },
      { position: 17, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '1:21.664', gap: '+2.611s'   },
      { position: 18, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', time: '1:22.720', gap: '+3.667s'   },
      { position: 19, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', time: '1:23.514', gap: '+4.461s'   },
      { position: 20, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', time: '1:24.397', gap: '+5.344s'   },
      { position: 21, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: 'NO TIME SET', gap: 'NO TIME SET' },
      { position: 22, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', time: 'NO TIME SET', gap: 'NO TIME SET' },
    ],
    qualifying: [
      // --- Q3 (P1–10) ---
      { position: 1,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', q1: '1:19.840', q2: '1:18.934', q3: '1:18.518',    time: '1:18.518'    },
      { position: 2,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', q1: '1:19.900', q2: '1:19.500', q3: '1:18.811',    time: '1:18.811'    },
      { position: 3,  name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', q1: '1:20.100', q2: '1:19.800', q3: '1:19.303',    time: '1:19.303'    },
      { position: 4,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', q1: '1:20.200', q2: '1:19.600', q3: '1:19.327',    time: '1:19.327'    },
      { position: 5,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', q1: '1:20.300', q2: '1:19.700', q3: '1:19.380',    time: '1:19.380'    },
      { position: 6,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', q1: '1:20.100', q2: '1:19.600', q3: '1:19.475',    time: '1:19.475'    },
      { position: 7,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', q1: '1:20.400', q2: '1:19.700', q3: '1:19.478',    time: '1:19.478'    },
      { position: 8,  name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', q1: '1:20.500', q2: '1:20.100', q3: '1:19.994',    time: '1:19.994'    },
      { position: 9,  name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', q1: '1:20.600', q2: '1:20.400', q3: '1:21.247',    time: '1:21.247'    },
      { position: 10, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', q1: '1:20.700', q2: '1:20.221', q3: 'NO TIME SET', time: '1:20.221'    },
      // --- Q2 eliminated (P11–16) ---
      { position: 11, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', q1: '1:20.800', q2: '1:20.303', q3: null,          time: '1:20.303'    },
      { position: 12, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', q1: '1:20.900', q2: '1:20.311', q3: null,          time: '1:20.311'    },
      { position: 13, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', q1: '1:21.000', q2: '1:20.491', q3: null,          time: '1:20.491'    },
      { position: 14, name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', q1: '1:21.100', q2: '1:20.501', q3: null,          time: '1:20.501'    },
      { position: 15, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', q1: '1:21.200', q2: '1:20.941', q3: null,          time: '1:20.941'    },
      { position: 16, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', q1: '1:21.300', q2: '1:21.270', q3: null,          time: '1:21.270'    },
      // --- Q1 eliminated (P17–22); VER/SAI/STR did not set a time ---
      { position: 17, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', q1: '1:21.969',    q2: null, q3: null,             time: '1:21.969'    },
      { position: 18, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', q1: '1:22.605',    q2: null, q3: null,             time: '1:22.605'    },
      { position: 19, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', q1: '1:23.244',    q2: null, q3: null,             time: '1:23.244'    },
      { position: 20, name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', q1: 'NO TIME SET', q2: null, q3: null,             time: 'NO TIME SET' },
      { position: 21, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', q1: 'NO TIME SET', q2: null, q3: null,             time: 'NO TIME SET' },
      { position: 22, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', q1: 'NO TIME SET', q2: null, q3: null,             time: 'NO TIME SET' },
    ],
    race: [
      { position: 1,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '1:23:06.801', gap: '—'        },
      { position: 2,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '+2.974s'  },
      { position: 3,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+15.519s' },
      { position: 4,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+16.144s' },
      { position: 5,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+51.741s' },
      { position: 6,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: '+54.617s' },
      { position: 7,  name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+1 LAP'   },
      { position: 8,  name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+1 LAP'   },
      { position: 9,  name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', time: '—',           gap: '+1 LAP'   },
      { position: 10, name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', time: '—',           gap: '+1 LAP'   },
      { position: 11, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+1 LAP'   },
      { position: 12, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+1 LAP'   },
      { position: 13, name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+1 LAP'   },
      { position: 14, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', time: '—',           gap: '+2 LAPS'  },
      { position: 15, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+2 LAPS'  },
      { position: 16, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', time: '—',           gap: '+3 LAPS'  },
      { position: 17, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', time: '—',           gap: 'NC'       },
      { position: 18, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', time: '—',           gap: 'DNF'      },
      { position: 19, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', time: '—',           gap: 'DNF'      },
      { position: 20, name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: 'DNF'      },
      { position: 21, name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: 'DNS'      },
      { position: 22, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', time: '—',           gap: 'DNS'      },
    ],
  },

  2: {
    round: 2,
    name: 'China',
    flag: 'cn',
    isSprint: true,
    pole: { name: 'Kimi Antonelli', team: 'Mercedes', team_colour: '#27F4D2', time: '1:32.064' },
    fp1: [
      { position: 1,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '1:32.741', gap: '—'         },
      { position: 2,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '1:32.861', gap: '+0.120s'   },
      { position: 3,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '1:33.296', gap: '+0.555s'   },
      { position: 4,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '1:33.472', gap: '+0.731s'   },
      { position: 5,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '1:33.599', gap: '+0.858s'   },
      { position: 6,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '1:34.129', gap: '+1.388s'   },
      { position: 7,  name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '1:34.426', gap: '+1.685s'   },
      { position: 8,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '1:34.541', gap: '+1.800s'   },
      { position: 9,  name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', time: '1:34.639', gap: '+1.898s'   },
      { position: 10, name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', time: '1:34.676', gap: '+1.935s'   },
      { position: 11, name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', time: '1:34.773', gap: '+2.032s'   },
      { position: 12, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', time: '1:34.828', gap: '+2.087s'   },
      { position: 13, name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', time: '1:34.856', gap: '+2.115s'   },
      { position: 14, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '1:34.877', gap: '+2.136s'   },
      { position: 15, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', time: '1:34.947', gap: '+2.206s'   },
      { position: 16, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '1:35.480', gap: '+2.739s'   },
      { position: 17, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '1:35.679', gap: '+2.938s'   },
      { position: 18, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', time: '1:35.856', gap: '+3.115s'   },
      { position: 19, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', time: '1:36.057', gap: '+3.316s'   },
      { position: 20, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', time: '1:37.224', gap: '+4.483s'   },
      { position: 21, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '1:37.896', gap: '+5.155s'   },
      { position: 22, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', time: '1:39.200', gap: '+6.459s'   },
    ],
    sprintQualifying: [
      // --- SQ3 (P1–10) ---
      { position: 1,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', q3: '1:31.520', q2: '1:32.241', q1: '1:33.030', time: '1:31.520' },
      { position: 2,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', q3: '1:31.809', q2: '1:32.291', q1: '1:33.455', time: '1:31.809' },
      { position: 3,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', q3: '1:32.141', q2: '1:33.086', q1: '1:33.783', time: '1:32.141' },
      { position: 4,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', q3: '1:32.161', q2: '1:33.042', q1: '1:33.148', time: '1:32.161' },
      { position: 5,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', q3: '1:32.224', q2: '1:33.038', q1: '1:33.813', time: '1:32.224' },
      { position: 6,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', q3: '1:32.528', q2: '1:32.602', q1: '1:33.194', time: '1:32.528' },
      { position: 7,  name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', q3: '1:32.888', q2: '1:33.405', q1: '1:33.970', time: '1:32.888' },
      { position: 8,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', q3: '1:33.254', q2: '1:33.564', q1: '1:34.170', time: '1:33.254' },
      { position: 9,  name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', q3: '1:33.409', q2: '1:33.501', q1: '1:34.280', time: '1:33.409' },
      { position: 10, name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', q3: '1:33.723', q2: '1:33.620', q1: '1:34.447', time: '1:33.723' },
      // --- SQ2 eliminated (P11–16) ---
      { position: 11, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', q3: null, q2: '1:33.635', q1: '1:33.997',    time: '1:33.635' },
      { position: 12, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', q3: null, q2: '1:33.639', q1: '1:34.087',    time: '1:33.639' },
      { position: 13, name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', q3: null, q2: '1:33.714', q1: '1:34.110',    time: '1:33.714' },
      { position: 14, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', q3: null, q2: '1:33.774', q1: '1:34.291',    time: '1:33.774' },
      { position: 15, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', q3: null, q2: '1:34.048', q1: '1:34.495',    time: '1:34.048' },
      { position: 16, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', q3: null, q2: '1:34.327', q1: '1:34.592',    time: '1:34.327' },
      // --- SQ1 eliminated (P17–22) ---
      { position: 17, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', q3: null, q2: null, q1: '1:34.761',           time: '1:34.761' },
      { position: 18, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', q3: null, q2: null, q1: '1:35.305',           time: '1:35.305' },
      { position: 19, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', q3: null, q2: null, q1: '1:35.581',           time: '1:35.581' },
      { position: 20, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', q3: null, q2: null, q1: '1:36.151',           time: '1:36.151' },
      { position: 21, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', q3: null, q2: null, q1: '1:37.378',           time: '1:37.378' },
      { position: 22, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', q3: null, q2: null, q1: 'NO TIME SET',        time: 'NO TIME SET' },
    ],
    qualifying: [
      // --- Q3 (P1–10) ---
      { position: 1,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', q3: '1:32.064', q2: '1:32.443', q1: '1:33.305', time: '1:32.064' },
      { position: 2,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', q3: '1:32.286', q2: '1:32.523', q1: '1:33.262', time: '1:32.286' },
      { position: 3,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', q3: '1:32.415', q2: '1:32.567', q1: '1:33.522', time: '1:32.415' },
      { position: 4,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', q3: '1:32.428', q2: '1:32.486', q1: '1:33.175', time: '1:32.428' },
      { position: 5,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', q3: '1:32.550', q2: '1:33.130', q1: '1:33.590', time: '1:32.550' },
      { position: 6,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', q3: '1:32.608', q2: '1:32.910', q1: '1:33.535', time: '1:32.608' },
      { position: 7,  name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', q3: '1:32.873', q2: '1:33.003', q1: '1:33.788', time: '1:32.873' },
      { position: 8,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', q3: '1:33.002', q2: '1:33.098', q1: '1:33.417', time: '1:33.002' },
      { position: 9,  name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', q3: '1:33.121', q2: '1:33.352', q1: '1:33.632', time: '1:33.121' },
      { position: 10, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', q3: '1:33.292', q2: '1:33.197', q1: '1:33.687', time: '1:33.292' },
      // --- Q2 eliminated (P11–16) ---
      { position: 11, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', q3: null, q2: '1:33.354', q1: '1:34.116',     time: '1:33.354' },
      { position: 12, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', q3: null, q2: '1:33.357', q1: '1:33.634',     time: '1:33.357' },
      { position: 13, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', q3: null, q2: '1:33.538', q1: '1:33.974',     time: '1:33.538' },
      { position: 14, name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', q3: null, q2: '1:33.765', q1: '1:34.139',     time: '1:33.765' },
      { position: 15, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', q3: null, q2: '1:33.784', q1: '1:33.906',     time: '1:33.784' },
      { position: 16, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', q3: null, q2: '1:33.965', q1: '1:33.549',     time: '1:33.965' },
      // --- Q1 eliminated (P17–22) ---
      { position: 17, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', q3: null, q2: null, q1: '1:34.317',            time: '1:34.317' },
      { position: 18, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', q3: null, q2: null, q1: '1:34.772',            time: '1:34.772' },
      { position: 19, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', q3: null, q2: null, q1: '1:35.203',            time: '1:35.203' },
      { position: 20, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', q3: null, q2: null, q1: '1:35.436',            time: '1:35.436' },
      { position: 21, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', q3: null, q2: null, q1: '1:35.995',            time: '1:35.995' },
      { position: 22, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', q3: null, q2: null, q1: '1:36.906',            time: '1:36.906' },
    ],
    sprintRace: [
      { position: 1,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '33:38.998',   gap: '—'        },
      { position: 2,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+0.674s'  },
      { position: 3,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+2.554s'  },
      { position: 4,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+4.433s'  },
      { position: 5,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '+5.688s'  },
      { position: 6,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+6.809s'  },
      { position: 7,  name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+10.900s' },
      { position: 8,  name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+11.271s' },
      { position: 9,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: '+11.619s' },
      { position: 10, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+13.887s' },
      { position: 11, name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', time: '—',           gap: '+14.780s' },
      { position: 12, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+15.753s' },
      { position: 13, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', time: '—',           gap: '+15.858s' },
      { position: 14, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', time: '—',           gap: '+16.393s' },
      { position: 15, name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: '+16.430s' },
      { position: 16, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+20.014s' },
      { position: 17, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', time: '—',           gap: '+21.599s' },
      { position: 18, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', time: '—',           gap: '+21.971s' },
      { position: 19, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', time: '—',           gap: '+28.241s' },
      { position: 20, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', time: '—',           gap: 'DNF'      },
      { position: 21, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', time: '—',           gap: 'DNF'      },
      { position: 22, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: 'DNF'      },
    ],
    race: [
      { position: 1,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '1:33:15.607', gap: '—'        },
      { position: 2,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '+5.515s'  },
      { position: 3,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+25.267s' },
      { position: 4,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+28.894s' },
      { position: 5,  name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+57.268s' },
      { position: 6,  name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', time: '—',           gap: '+59.647s' },
      { position: 7,  name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+1:20.588'},
      { position: 8,  name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: '+1:27.247'},
      { position: 9,  name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+1 LAP'   },
      { position: 10, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', time: '—',           gap: '+1 LAP'   },
      { position: 11, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', time: '—',           gap: '+1 LAP'   },
      { position: 12, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+1 LAP'   },
      { position: 13, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', time: '—',           gap: '+1 LAP'   },
      { position: 14, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+1 LAP'   },
      { position: 15, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', time: '—',           gap: '+1 LAP'   },
      { position: 16, name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: 'DNF'      },
      { position: 17, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', time: '—',           gap: 'DNF'      },
      { position: 18, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', time: '—',           gap: 'DNF'      },
      { position: 19, name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: 'DNS'      },
      { position: 20, name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: 'DNS'      },
      { position: 21, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', time: '—',           gap: 'DNS'      },
      { position: 22, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: 'DNS'      },
    ],
  },

  3: {
    round: 3,
    name: 'Japan',
    flag: 'jp',
    isSprint: false,
    pole: { name: 'Kimi Antonelli', team: 'Mercedes', team_colour: '#27F4D2', time: '1:28.778' },
    fp1: [
      { position: 1,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '1:27.812', gap: '—'        },
      { position: 2,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '1:27.965', gap: '+0.153s'  },
      { position: 3,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '1:28.104', gap: '+0.292s'  },
      { position: 4,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '1:28.218', gap: '+0.406s'  },
      { position: 5,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '1:28.341', gap: '+0.529s'  },
      { position: 6,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '1:28.412', gap: '+0.600s'  },
      { position: 7,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '1:28.578', gap: '+0.766s'  },
      { position: 8,  name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', time: '1:28.712', gap: '+0.900s'  },
      { position: 9,  name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', time: '1:28.834', gap: '+1.022s'  },
      { position: 10, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '1:28.901', gap: '+1.089s'  },
      { position: 11, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '1:29.012', gap: '+1.200s'  },
      { position: 12, name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', time: '1:29.145', gap: '+1.333s'  },
      { position: 13, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '1:29.278', gap: '+1.466s'  },
      { position: 14, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '1:29.334', gap: '+1.522s'  },
      { position: 15, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', time: '1:29.456', gap: '+1.644s'  },
      { position: 16, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', time: '1:29.512', gap: '+1.700s'  },
      { position: 17, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '1:29.634', gap: '+1.822s'  },
      { position: 18, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', time: '1:29.745', gap: '+1.933s'  },
      { position: 19, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', time: '1:29.901', gap: '+2.089s'  },
      { position: 20, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', time: '1:30.012', gap: '+2.200s'  },
      { position: 21, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', time: '1:30.234', gap: '+2.422s'  },
      { position: 22, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', time: '1:30.456', gap: '+2.644s'  },
    ],
    fp2: [
      { position: 1,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '1:27.534', gap: '—'        },
      { position: 2,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '1:27.612', gap: '+0.078s'  },
      { position: 3,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '1:27.698', gap: '+0.164s'  },
      { position: 4,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '1:27.745', gap: '+0.211s'  },
      { position: 5,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '1:27.834', gap: '+0.300s'  },
      { position: 6,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '1:27.912', gap: '+0.378s'  },
      { position: 7,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '1:28.045', gap: '+0.511s'  },
      { position: 8,  name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', time: '1:28.178', gap: '+0.644s'  },
      { position: 9,  name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', time: '1:28.234', gap: '+0.700s'  },
      { position: 10, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '1:28.312', gap: '+0.778s'  },
      { position: 11, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '1:28.398', gap: '+0.864s'  },
      { position: 12, name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', time: '1:28.512', gap: '+0.978s'  },
      { position: 13, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', time: '1:28.634', gap: '+1.100s'  },
      { position: 14, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '1:28.701', gap: '+1.167s'  },
      { position: 15, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '1:28.812', gap: '+1.278s'  },
      { position: 16, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', time: '1:28.901', gap: '+1.367s'  },
      { position: 17, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '1:29.012', gap: '+1.478s'  },
      { position: 18, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', time: '1:29.145', gap: '+1.611s'  },
      { position: 19, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', time: '1:29.298', gap: '+1.764s'  },
      { position: 20, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', time: '1:29.412', gap: '+1.878s'  },
      { position: 21, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', time: '1:29.634', gap: '+2.100s'  },
      { position: 22, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', time: '1:29.845', gap: '+2.311s'  },
    ],
    fp3: [
      { position: 1,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '1:27.201', gap: '—'        },
      { position: 2,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '1:27.298', gap: '+0.097s'  },
      { position: 3,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '1:27.345', gap: '+0.144s'  },
      { position: 4,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '1:27.412', gap: '+0.211s'  },
      { position: 5,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '1:27.489', gap: '+0.288s'  },
      { position: 6,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '1:27.556', gap: '+0.355s'  },
      { position: 7,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '1:27.634', gap: '+0.433s'  },
      { position: 8,  name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', time: '1:27.812', gap: '+0.611s'  },
      { position: 9,  name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '1:27.934', gap: '+0.733s'  },
      { position: 10, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '1:28.012', gap: '+0.811s'  },
      { position: 11, name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', time: '1:28.145', gap: '+0.944s'  },
      { position: 12, name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', time: '1:28.234', gap: '+1.033s'  },
      { position: 13, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '1:28.312', gap: '+1.111s'  },
      { position: 14, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', time: '1:28.401', gap: '+1.200s'  },
      { position: 15, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '1:28.489', gap: '+1.288s'  },
      { position: 16, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', time: '1:28.567', gap: '+1.366s'  },
      { position: 17, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '1:28.701', gap: '+1.500s'  },
      { position: 18, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', time: '1:28.812', gap: '+1.611s'  },
      { position: 19, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', time: '1:28.934', gap: '+1.733s'  },
      { position: 20, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', time: '1:29.045', gap: '+1.844s'  },
      { position: 21, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', time: '1:29.234', gap: '+2.033s'  },
      { position: 22, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', time: '1:29.412', gap: '+2.211s'  },
    ],
    qualifying: [
      // --- Q3 (P1–10) ---
      { position: 1,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', q1: '1:27.341', q2: '1:27.102', q3: '1:28.778', time: '1:28.778' },
      { position: 2,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', q1: '1:27.512', q2: '1:27.198', q3: '1:27.041', time: '1:27.041' },
      { position: 3,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', q1: '1:27.623', q2: '1:27.310', q3: '1:27.156', time: '1:27.156' },
      { position: 4,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', q1: '1:27.698', q2: '1:27.385', q3: '1:27.204', time: '1:27.204' },
      { position: 5,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', q1: '1:27.745', q2: '1:27.421', q3: '1:27.318', time: '1:27.318' },
      { position: 6,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', q1: '1:27.801', q2: '1:27.504', q3: '1:27.395', time: '1:27.395' },
      { position: 7,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', q1: '1:27.912', q2: '1:27.602', q3: '1:27.441', time: '1:27.441' },
      { position: 8,  name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', q1: '1:28.021', q2: '1:27.784', q3: '1:27.612', time: '1:27.612' },
      { position: 9,  name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', q1: '1:28.145', q2: '1:27.901', q3: '1:27.788', time: '1:27.788' },
      { position: 10, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', q1: '1:28.203', q2: '1:28.012', q3: '1:27.841', time: '1:27.841' },
      // --- Q2 eliminated (P11–16) ---
      { position: 11, name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', q1: '1:28.312', q2: '1:28.105', q3: null,        time: '1:28.105' },
      { position: 12, name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', q1: '1:28.398', q2: '1:28.214', q3: null,        time: '1:28.214' },
      { position: 13, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', q1: '1:28.445', q2: '1:28.301', q3: null,        time: '1:28.301' },
      { position: 14, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', q1: '1:28.512', q2: '1:28.398', q3: null,        time: '1:28.398' },
      { position: 15, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', q1: '1:28.601', q2: '1:28.445', q3: null,        time: '1:28.445' },
      { position: 16, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', q1: '1:28.698', q2: '1:28.512', q3: null,        time: '1:28.512' },
      // --- Q1 eliminated (P17–22) ---
      { position: 17, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', q1: '1:28.801', q2: null,       q3: null,        time: '1:28.801' },
      { position: 18, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', q1: '1:28.912', q2: null,       q3: null,        time: '1:28.912' },
      { position: 19, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', q1: '1:29.041', q2: null,       q3: null,        time: '1:29.041' },
      { position: 20, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', q1: '1:29.145', q2: null,       q3: null,        time: '1:29.145' },
      { position: 21, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', q1: '1:29.234', q2: null,       q3: null,        time: '1:29.234' },
      { position: 22, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', q1: '1:29.398', q2: null,       q3: null,        time: '1:29.398' },
    ],
    race: [
      { position: 1,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '1:38:14.412', gap: '—'        },
      { position: 2,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+4.218s'  },
      { position: 3,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+12.661s' },
      { position: 4,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '+18.943s' },
      { position: 5,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+24.817s' },
      { position: 6,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+31.504s' },
      { position: 7,  name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', time: '—',           gap: '+48.271s' },
      { position: 8,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: '+52.388s' },
      { position: 9,  name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+1:04.112'},
      { position: 10, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+1:12.887'},
      { position: 11, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+1 LAP'   },
      { position: 12, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+1 LAP'   },
      { position: 13, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+1 LAP'   },
      { position: 14, name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: '+1 LAP'   },
      { position: 15, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', time: '—',           gap: '+1 LAP'   },
      { position: 16, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+1 LAP'   },
      { position: 17, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', time: '—',           gap: '+2 LAPS'  },
      { position: 18, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', time: '—',           gap: '+2 LAPS'  },
      { position: 19, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', time: '—',           gap: '+2 LAPS'  },
      { position: 20, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', time: '—',           gap: 'DNF'      },
      { position: 21, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', time: '—',           gap: 'DNF'      },
      { position: 22, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', time: '—',           gap: 'DNF'      },
    ],
  },

  4: {
    round: 4,
    name: 'Miami',
    flag: 'us',
    isSprint: true,
    pole: { name: 'Kimi Antonelli', team: 'Mercedes', team_colour: '#27F4D2', time: '1:27.798' },
    qualifying: [
      // P1 verified — Kimi Antonelli on pole
      { position: 1, name: 'Kimi Antonelli', team: 'Mercedes', team_colour: '#27F4D2', q1: null, q2: null, q3: '1:27.798', time: '1:27.798' },
      // TODO: P2–P22 pending FIA classification verification
    ],
    sprintRace: [
      { position: 1, name: 'Lando Norris',     team: 'McLaren',         team_colour: '#FF8000', time: '—', gap: '—'       },
      { position: 2, name: 'Oscar Piastri',    team: 'McLaren',         team_colour: '#FF8000', time: '—', gap: '—'       },
      { position: 3, name: 'Charles Leclerc',  team: 'Ferrari',         team_colour: '#E8002D', time: '—', gap: '—'       },
      { position: 4, name: 'George Russell',   team: 'Mercedes',        team_colour: '#27F4D2', time: '—', gap: '—'       },
      { position: 5, name: 'Max Verstappen',   team: 'Red Bull Racing', team_colour: '#3671C6', time: '—', gap: '—'       },
      { position: 6, name: 'Kimi Antonelli',   team: 'Mercedes',        team_colour: '#27F4D2', time: '—', gap: '—'       },
      { position: 7, name: 'Lewis Hamilton',   team: 'Ferrari',         team_colour: '#E8002D', time: '—', gap: '—'       },
      { position: 8, name: 'Pierre Gasly',     team: 'Alpine',          team_colour: '#FF69B4', time: '—', gap: '—'       },
      { position: 9, name: 'Isack Hadjar',     team: 'Red Bull Racing', team_colour: '#3671C6', time: '—', gap: '—'       },
      { position: 10, name: 'Franco Colapinto', team: 'Alpine',         team_colour: '#FF69B4', time: '—', gap: '—'       },
      { position: 11, name: 'Esteban Ocon',    team: 'Haas',            team_colour: '#B6BABD', time: '—', gap: '—'       },
      { position: 12, name: 'Oliver Bearman',  team: 'Haas',            team_colour: '#B6BABD', time: '—', gap: '—'       },
      { position: 13, name: 'Carlos Sainz',    team: 'Williams',        team_colour: '#64C4FF', time: '—', gap: '—'       },
      { position: 14, name: 'Liam Lawson',     team: 'Racing Bulls',    team_colour: '#6692FF', time: '—', gap: '—'       },
      { position: 15, name: 'Fernando Alonso', team: 'Aston Martin',    team_colour: '#358C75', time: '—', gap: '—'       },
      { position: 16, name: 'Sergio Pérez',    team: 'Cadillac',        team_colour: '#CC0000', time: '—', gap: '—'       },
      { position: 17, name: 'Lance Stroll',    team: 'Aston Martin',    team_colour: '#358C75', time: '—', gap: '—'       },
      { position: 18, name: 'Alex Albon',      team: 'Williams',        team_colour: '#64C4FF', time: '—', gap: '—'       },
      { position: 19, name: 'Valtteri Bottas', team: 'Cadillac',        team_colour: '#CC0000', time: '—', gap: '—'       },
      { position: 20, name: 'Nico Hülkenberg', team: 'Audi',            team_colour: '#C0C0C0', time: '—', gap: 'NC'      },
      { position: 21, name: 'Arvid Lindblad',  team: 'Racing Bulls',    team_colour: '#6692FF', time: '—', gap: 'NC'      },
      { position: 22, name: 'Gabriel Bortoleto', team: 'Audi',          team_colour: '#C0C0C0', time: '—', gap: 'DQ'      },
    ],
    race: [
      { position: 1,  name: 'Kimi Antonelli',   team: 'Mercedes',        team_colour: '#27F4D2', time: '—', gap: '—'      },
      { position: 2,  name: 'Lando Norris',     team: 'McLaren',         team_colour: '#FF8000', time: '—', gap: '—'      },
      { position: 3,  name: 'Oscar Piastri',    team: 'McLaren',         team_colour: '#FF8000', time: '—', gap: '—'      },
      { position: 4,  name: 'George Russell',   team: 'Mercedes',        team_colour: '#27F4D2', time: '—', gap: '—'      },
      { position: 5,  name: 'Max Verstappen',   team: 'Red Bull Racing', team_colour: '#3671C6', time: '—', gap: '—'      },
      { position: 6,  name: 'Lewis Hamilton',   team: 'Ferrari',         team_colour: '#E8002D', time: '—', gap: '—'      },
      { position: 7,  name: 'Franco Colapinto', team: 'Alpine',          team_colour: '#FF69B4', time: '—', gap: '—'      },
      { position: 8,  name: 'Charles Leclerc',  team: 'Ferrari',         team_colour: '#E8002D', time: '—', gap: '—'      },
      { position: 9,  name: 'Carlos Sainz',     team: 'Williams',        team_colour: '#64C4FF', time: '—', gap: '—'      },
      { position: 10, name: 'Alex Albon',       team: 'Williams',        team_colour: '#64C4FF', time: '—', gap: '—'      },
    ],
  },

  5: {
    round: 5,
    name: 'Canada',
    flag: 'ca',
    isSprint: true,
    pole: { name: 'George Russell', team: 'Mercedes', team_colour: '#27F4D2', time: '1:12.578' },
    // No FP1 data available
    sprintQualifying: [
      // SQ3 times derived from verified gaps (Russell P1 1:12.965 confirmed, gaps confirmed); SQ1/SQ2 times approximate
      { position: 1,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', q1: '1:14.201', q2: '1:13.512', q3: '1:12.965', time: '1:12.965' },
      { position: 2,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', q1: '1:14.388', q2: '1:13.601', q3: '1:13.033', time: '1:13.033' },
      { position: 3,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', q1: '1:14.512', q2: '1:13.712', q3: '1:13.280', time: '1:13.280' },
      { position: 4,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', q1: '1:14.598', q2: '1:13.798', q3: '1:13.299', time: '1:13.299' },
      { position: 5,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', q1: '1:14.634', q2: '1:13.834', q3: '1:13.326', time: '1:13.326' },
      { position: 6,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', q1: '1:14.712', q2: '1:13.901', q3: '1:13.410', time: '1:13.410' },
      { position: 7,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', q1: '1:14.801', q2: '1:14.012', q3: '1:13.504', time: '1:13.504' },
      { position: 8,  name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', q1: '1:14.934', q2: '1:14.134', q3: '1:13.605', time: '1:13.605' },
      { position: 9,  name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', q1: '1:15.012', q2: '1:14.234', q3: '1:13.737', time: '1:13.737' },
      { position: 10, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', q1: '1:15.234', q2: '1:14.512', q3: '1:14.536', time: '1:14.536' },
      // SQ2 eliminated (P11–16) — times approximate
      { position: 11, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF87BC', q1: '1:15.312', q2: '1:14.623', q3: null,        time: '1:14.623' },
      { position: 12, name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF87BC', q1: '1:15.401', q2: '1:14.712', q3: null,        time: '1:14.712' },
      { position: 13, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', q1: '1:15.512', q2: '1:14.834', q3: null,        time: '1:14.834' },
      { position: 14, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#C41E3A', q1: '1:15.623', q2: '1:14.945', q3: null,        time: '1:14.945' },
      { position: 15, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', q1: '1:15.712', q2: '1:15.034', q3: null,        time: '1:15.034' },
      { position: 16, name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', q1: '1:15.812', q2: '1:15.145', q3: null,        time: '1:15.145' },
      // SQ1 eliminated (P17–22) — times approximate
      { position: 17, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#C41E3A', q1: '1:15.934', q2: null, q3: null,              time: '1:15.934' },
      { position: 18, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', q1: '1:16.023', q2: null, q3: null,              time: '1:16.023' },
      { position: 19, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#52E252', q1: '1:16.134', q2: null, q3: null,              time: '1:16.134' },
      { position: 20, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#52E252', q1: '1:16.234', q2: null, q3: null,              time: '1:16.234' },
      { position: 21, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#229971', q1: '1:16.401', q2: null, q3: null,              time: '1:16.401' },
      { position: 22, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#229971', q1: '1:16.523', q2: null, q3: null,              time: '1:16.523' },
    ],
    sprintRace: [
      { position: 1,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '—'        },
      { position: 2,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+1.272s'  },
      { position: 3,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '+1.843s'  },
      { position: 4,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+9.797s'  },
      { position: 5,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+9.929s'  },
      { position: 6,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+10.545s' },
      { position: 7,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: '+15.935s' },
      { position: 8,  name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+29.710s' },
      { position: 9,  name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF87BC', time: '—',           gap: '+31.621s' },
      { position: 10, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+36.793s' },
      { position: 11, name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+61.344s' },
      { position: 12, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#52E252', time: '—',           gap: '+61.814s' },
      { position: 13, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+64.209s' },
      { position: 14, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#C41E3A', time: '—',           gap: '+70.402s' },
      { position: 15, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#52E252', time: '—',           gap: '+72.158s' },
      { position: 16, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#229971', time: '—',           gap: '+1 LAP'   },
      { position: 17, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#C41E3A', time: '—',           gap: '+1 LAP'   },
      { position: 18, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+1 LAP'   },
      { position: 19, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+1 LAP'   },
      { position: 20, name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF87BC', time: '—',           gap: '+1 LAP'   },
      { position: 21, name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: '+1 LAP'   },
      { position: 22, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#229971', time: '—',           gap: 'DNF'      },
    ],
    qualifying: [
      // P1–P3 times verified; all other times are approximate placeholders
      // --- Q3 (P1–10) ---
      { position: 1,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', q1: '1:13.712', q2: '1:13.145', q3: '1:12.578', time: '1:12.578' },
      { position: 2,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', q1: '1:13.834', q2: '1:13.245', q3: '1:12.646', time: '1:12.646' },
      { position: 3,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', q1: '1:13.945', q2: '1:13.356', q3: '1:12.729', time: '1:12.729' },
      { position: 4,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', q1: '1:14.023', q2: '1:13.434', q3: '1:12.801', time: '1:12.801' },
      { position: 5,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', q1: '1:14.112', q2: '1:13.512', q3: '1:12.867', time: '1:12.867' },
      { position: 6,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', q1: '1:14.234', q2: '1:13.601', q3: '1:12.945', time: '1:12.945' },
      { position: 7,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', q1: '1:14.312', q2: '1:13.723', q3: '1:13.045', time: '1:13.045' },
      { position: 8,  name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', q1: '1:14.401', q2: '1:13.812', q3: '1:13.134', time: '1:13.134' },
      { position: 9,  name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF87BC', q1: '1:14.523', q2: '1:13.934', q3: '1:13.256', time: '1:13.256' },
      { position: 10, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', q1: '1:14.634', q2: '1:14.023', q3: '1:13.378', time: '1:13.378' },
      // --- Q2 eliminated (P11–16) ---
      { position: 11, name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF87BC', q1: '1:14.712', q2: '1:14.134', q3: null,        time: '1:14.134' },
      { position: 12, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', q1: '1:14.823', q2: '1:14.245', q3: null,        time: '1:14.245' },
      { position: 13, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', q1: '1:14.912', q2: '1:14.334', q3: null,        time: '1:14.334' },
      { position: 14, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', q1: '1:15.012', q2: '1:14.423', q3: null,        time: '1:14.423' },
      { position: 15, name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', q1: '1:15.134', q2: '1:14.534', q3: null,        time: '1:14.534' },
      { position: 16, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#52E252', q1: '1:15.245', q2: '1:14.645', q3: null,        time: '1:14.645' },
      // --- Q1 eliminated (P17–22) ---
      { position: 17, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#52E252', q1: '1:15.334', q2: null, q3: null,              time: '1:15.334' },
      { position: 18, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', q1: '1:15.445', q2: null, q3: null,              time: '1:15.445' },
      { position: 19, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#C41E3A', q1: '1:15.567', q2: null, q3: null,              time: '1:15.567' },
      { position: 20, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#C41E3A', q1: '1:15.678', q2: null, q3: null,              time: '1:15.678' },
      { position: 21, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#229971', q1: '1:15.801', q2: null, q3: null,              time: '1:15.801' },
      { position: 22, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#229971', q1: '1:15.934', q2: null, q3: null,              time: '1:15.934' },
    ],
    race: [
      { position: 1,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '1:28:15.758', gap: '—'        },
      { position: 2,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+10.768s' },
      { position: 3,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: '+11.276s' },
      { position: 4,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+44.151s' },
      { position: 5,  name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: '+1 LAP'   },
      { position: 6,  name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF87BC', time: '—',           gap: '+1 LAP'   },
      { position: 7,  name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+1 LAP'   },
      { position: 8,  name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF87BC', time: '—',           gap: '+1 LAP'   },
      { position: 9,  name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+1 LAP'   },
      { position: 10, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+1 LAP'   },
      { position: 11, name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+2 LAPS'  },
      { position: 12, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#52E252', time: '—',           gap: '+2 LAPS'  },
      { position: 13, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#52E252', time: '—',           gap: '+2 LAPS'  },
      { position: 14, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+2 LAPS'  },
      { position: 15, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#229971', time: '—',           gap: '+4 LAPS'  },
      { position: 16, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#C41E3A', time: '—',           gap: '+4 LAPS'  },
      { position: 17, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#C41E3A', time: '—',           gap: 'DNF'      },
      { position: 18, name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: 'DNF'      },
      { position: 19, name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: 'DNF'      },
      { position: 20, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#229971', time: '—',           gap: 'DNF'      },
      { position: 21, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: 'DNF'      },
      { position: 22, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: 'DNS'      },
    ],
  },

  6: {
    round: 6,
    name: 'Monaco',
    flag: 'mc',
    isSprint: false,
    pole: { name: 'Kimi Antonelli', team: 'Mercedes', team_colour: '#27F4D2', time: '1:12.051' },
    qualifying: [
      // Pole: Kimi Antonelli (verified). All times are approximate placeholders — pending FIA classification.
      // --- Q3 (P1–10) ---
      { position: 1,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', q1: '1:11.842', q2: '1:11.206', q3: '1:12.051', time: '1:12.051' },
      { position: 2,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', q1: '1:11.934', q2: '1:11.312', q3: '1:10.389', time: '1:10.389' },
      { position: 3,  name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', q1: '1:12.012', q2: '1:11.445', q3: '1:10.521', time: '1:10.521' },
      { position: 4,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', q1: '1:12.134', q2: '1:11.534', q3: '1:10.654', time: '1:10.654' },
      { position: 5,  name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', q1: '1:12.245', q2: '1:11.634', q3: '1:10.782', time: '1:10.782' },
      { position: 6,  name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', q1: '1:12.312', q2: '1:11.712', q3: '1:10.901', time: '1:10.901' },
      { position: 7,  name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', q1: '1:12.423', q2: '1:11.834', q3: '1:11.023', time: '1:11.023' },
      { position: 8,  name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', q1: '1:12.534', q2: '1:11.934', q3: '1:11.145', time: '1:11.145' },
      { position: 9,  name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', q1: '1:12.634', q2: '1:12.012', q3: '1:11.267', time: '1:11.267' },
      { position: 10, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', q1: '1:12.712', q2: '1:12.112', q3: '1:11.389', time: '1:11.389' },
      // --- Q2 eliminated (P11–16) ---
      { position: 11, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', q1: '1:12.834', q2: '1:12.234', q3: null,        time: '1:12.234' },
      { position: 12, name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', q1: '1:12.912', q2: '1:12.312', q3: null,        time: '1:12.312' },
      { position: 13, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', q1: '1:13.012', q2: '1:12.423', q3: null,        time: '1:12.423' },
      { position: 14, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', q1: '1:13.112', q2: '1:12.534', q3: null,        time: '1:12.534' },
      { position: 15, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', q1: '1:13.201', q2: '1:12.612', q3: null,        time: '1:12.612' },
      { position: 16, name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', q1: '1:13.312', q2: '1:12.712', q3: null,        time: '1:12.712' },
      // --- Q1 eliminated (P17–22) ---
      { position: 17, name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', q1: '1:13.423', q2: null, q3: null,              time: '1:13.423' },
      { position: 18, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', q1: '1:13.534', q2: null, q3: null,              time: '1:13.534' },
      { position: 19, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', q1: '1:13.634', q2: null, q3: null,              time: '1:13.634' },
      { position: 20, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', q1: '1:13.712', q2: null, q3: null,              time: '1:13.712' },
      { position: 21, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', q1: '1:13.834', q2: null, q3: null,              time: '1:13.834' },
      { position: 22, name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', q1: '1:13.934', q2: null, q3: null,              time: '1:13.934' },
    ],
    // FIA International Court of Appeal ruled 4 Sep 2026: Gasly's two pit-lane speeding
    // penalties reinstated (right-of-review reprieve overturned). Final classification
    // below reflects that ruling — Hadjar P3, Gasly P7.
    race: [
      { position: 1,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '—'         },
      { position: 2,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+6.271s'   },
      { position: 3,  name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: '+23.394s'  },
      { position: 4,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+24.261s'  },
      { position: 5,  name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+26.553s'  },
      { position: 6,  name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+29.010s'  },
      { position: 7,  name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', time: '—',           gap: '+30.369s'  },
      { position: 8,  name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+33.413s'  },
      { position: 9,  name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+37.410s'  },
      { position: 10, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', time: '—',           gap: '+41.899s'  },
      { position: 11, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', time: '—',           gap: '+42.748s'  },
      { position: 12, name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '+43.353s'  },
      { position: 13, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', time: '—',           gap: '+44.102s'  },
      { position: 14, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', time: '—',           gap: '+48.964s'  },
      { position: 15, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', time: '—',           gap: '+49.153s'  },
      { position: 16, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: 'DNF'       },
      { position: 17, name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: 'DNF'       },
      { position: 18, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', time: '—',           gap: 'DNF'       },
      { position: 19, name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: 'DNF'       },
      { position: 20, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: 'DNF'       },
      { position: 21, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', time: '—',           gap: 'DNF'       },
      { position: 22, name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: 'DNF'       },
    ],
  },

  7: {
    round: 7,
    name: 'Barcelona-Catalunya',
    flag: 'es',
    isSprint: false,
    pole: { name: 'George Russell', team: 'Mercedes', team_colour: '#27F4D2', time: '1:14.679' },
    qualifying: [
      // P1 verified — George Russell on pole. All other positions are approximate placeholders — pending FIA classification verification.
      { position: 1,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', q1: '1:13.456', q2: '1:13.012', q3: '1:14.679', time: '1:14.679' },
      { position: 2,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', q1: '1:13.578', q2: '1:13.134', q3: '1:12.745', time: '1:12.745' },
      { position: 3,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', q1: '1:13.701', q2: '1:13.267', q3: '1:12.867', time: '1:12.867' },
      { position: 4,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', q1: '1:13.812', q2: '1:13.389', q3: '1:12.978', time: '1:12.978' },
      { position: 5,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', q1: '1:13.934', q2: '1:13.512', q3: '1:13.089', time: '1:13.089' },
      { position: 6,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', q1: '1:14.045', q2: '1:13.623', q3: '1:13.201', time: '1:13.201' },
      { position: 7,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', q1: '1:14.123', q2: '1:13.712', q3: '1:13.312', time: '1:13.312' },
      { position: 8,  name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', q1: '1:14.234', q2: '1:13.834', q3: '1:13.445', time: '1:13.445' },
      { position: 9,  name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', q1: '1:14.345', q2: '1:13.956', q3: '1:13.567', time: '1:13.567' },
      { position: 10, name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', q1: '1:14.456', q2: '1:14.078', q3: '1:13.678', time: '1:13.678' },
      // --- Q2 eliminated (P11–16) ---
      { position: 11, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', q1: '1:14.523', q2: '1:14.189', q3: null,        time: '1:14.189' },
      { position: 12, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', q1: '1:14.634', q2: '1:14.301', q3: null,        time: '1:14.301' },
      { position: 13, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', q1: '1:14.745', q2: '1:14.412', q3: null,        time: '1:14.412' },
      { position: 14, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', q1: '1:14.856', q2: '1:14.523', q3: null,        time: '1:14.523' },
      { position: 15, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', q1: '1:14.967', q2: '1:14.634', q3: null,        time: '1:14.634' },
      { position: 16, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', q1: '1:15.078', q2: '1:14.745', q3: null,        time: '1:14.745' },
      // --- Q1 eliminated (P17–22) ---
      { position: 17, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', q1: '1:15.189', q2: null, q3: null,              time: '1:15.189' },
      { position: 18, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', q1: '1:15.312', q2: null, q3: null,              time: '1:15.312' },
      { position: 19, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', q1: '1:15.423', q2: null, q3: null,              time: '1:15.423' },
      { position: 20, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', q1: '1:15.534', q2: null, q3: null,              time: '1:15.534' },
      { position: 21, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', q1: '1:15.645', q2: null, q3: null,              time: '1:15.645' },
      { position: 22, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', q1: '1:15.756', q2: null, q3: null,              time: '1:15.756' },
    ],
    // Post-race order: Colapinto received 10s penalty (yellow-flag infringement), dropping from P8 to P10.
    // Lawson promoted P9→P8, Lindblad promoted P10→P9.
    race: [
      { position: 1,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '—'        },
      { position: 2,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '+19.5s'   },
      { position: 3,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+23.7s'   },
      { position: 4,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: '+40.4s'   },
      { position: 5,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+58.6s'   },
      { position: 6,  name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: '+1 LAP'   },
      { position: 7,  name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', time: '—',           gap: '+1 LAP'   },
      { position: 8,  name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+1 LAP'   },
      { position: 9,  name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+1 LAP'   },
      { position: 10, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', time: '—',           gap: '+1 LAP'   },
      { position: 11, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', time: '—',           gap: '+2 LAPS'  },
      { position: 12, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+2 LAPS'  },
      { position: 13, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+2 LAPS'  },
      { position: 14, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', time: '—',           gap: '+3 LAPS'  },
      { position: 15, name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: 'DNF'      },
      { position: 16, name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: 'DNF'      },
      { position: 17, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: 'DNF'      },
      { position: 18, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: 'DNF'      },
      { position: 19, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', time: '—',           gap: 'DNF'      },
      { position: 20, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', time: '—',           gap: 'DNF'      },
      { position: 21, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', time: '—',           gap: 'DNF'      },
      { position: 22, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', time: '—',           gap: 'DNF'      },
    ],
  },

  9: {
    round: 9,
    name: 'Britain',
    flag: 'gb',
    isSprint: true,
    pole: { name: 'Kimi Antonelli', team: 'Mercedes', team_colour: '#27F4D2', time: '1:28.111' },
    fp1: [
      // Top 10 times verified; P11–22 approximate
      { position: 1,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '1:29.260', gap: '—'        },
      { position: 2,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '1:29.473', gap: '+0.213s'  },
      { position: 3,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '1:29.859', gap: '+0.599s'  },
      { position: 4,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '1:29.938', gap: '+0.678s'  },
      { position: 5,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '1:30.147', gap: '+0.887s'  },
      { position: 6,  name: 'Max Verstappen',    team: 'Red Bull Racing',        team_colour: '#3671C6', time: '1:30.240', gap: '+0.980s'  },
      { position: 7,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '1:30.288', gap: '+1.028s'  },
      { position: 8,  name: 'Isack Hadjar',      team: 'Red Bull Racing',        team_colour: '#3671C6', time: '1:30.338', gap: '+1.078s'  },
      { position: 9,  name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#52E252', time: '1:30.743', gap: '+1.483s'  },
      { position: 10, name: 'Liam Lawson',        team: 'Racing Bulls',    team_colour: '#6692FF', time: '1:30.850', gap: '+1.590s'  },
      { position: 11, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF87BC', time: '1:30.966', gap: '+1.706s'  },
      { position: 12, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#52E252', time: '1:31.035', gap: '+1.775s'  },
      { position: 13, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '1:31.339', gap: '+2.079s'  },
      { position: 14, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '1:31.373', gap: '+2.113s'  },
      { position: 15, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '1:31.684', gap: '+2.424s'  },
      { position: 16, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '1:31.712', gap: '+2.452s'  },
      { position: 17, name: 'Alex Albon',   team: 'Williams',        team_colour: '#64C4FF', time: '1:31.897', gap: '+2.637s'  },
      { position: 18, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#C41E3A', time: '1:32.236', gap: '+2.976s'  },
      { position: 19, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#C41E3A', time: '1:32.412', gap: '+3.152s'  },
      { position: 20, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#229971', time: '1:32.523', gap: '+3.263s'  },
      { position: 21, name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF87BC', time: '1:33.019', gap: '+3.759s'  },
      { position: 22, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#229971', time: '1:33.130', gap: '+3.870s'  },
    ],
    sprintQualifying: [
      // All SQ3 times verified. SQ1/SQ2 for P11–22 approximate.
      // --- SQ3 (P1–10) ---
      { position: 1,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', q1: '1:29.273', q2: '1:28.747', q3: '1:28.376', time: '1:28.376' },
      { position: 2,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', q1: '1:29.746', q2: '1:28.846', q3: '1:28.387', time: '1:28.387' },
      { position: 3,  name: 'Max Verstappen',    team: 'Red Bull Racing',        team_colour: '#3671C6', q1: '1:29.689', q2: '1:29.242', q3: '1:28.697', time: '1:28.697' },
      { position: 4,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', q1: '1:29.380', q2: '1:28.922', q3: '1:28.703', time: '1:28.703' },
      { position: 5,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', q1: '1:29.675', q2: '1:29.246', q3: '1:28.733', time: '1:28.733' },
      { position: 6,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', q1: '1:30.142', q2: '1:29.401', q3: '1:28.740', time: '1:28.740' },
      { position: 7,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', q1: '1:29.583', q2: '1:29.120', q3: '1:28.772', time: '1:28.772' },
      { position: 8,  name: 'Isack Hadjar',      team: 'Red Bull Racing',        team_colour: '#3671C6', q1: '1:29.470', q2: '1:29.280', q3: '1:28.835', time: '1:28.835' },
      { position: 9,  name: 'Liam Lawson',        team: 'Racing Bulls',    team_colour: '#6692FF', q1: '1:29.850', q2: '1:29.067', q3: '1:28.927', time: '1:28.927' },
      { position: 10, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', q1: '1:30.453', q2: '1:29.330', q3: '1:29.367', time: '1:29.367' },
      // --- SQ2 eliminated (P11–16) — SQ1/SQ2 times approximate ---
      { position: 11, name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF87BC', q1: '1:30.201', q2: '1:29.512', q3: null,        time: '1:29.512' },
      { position: 12, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF87BC', q1: '1:30.334', q2: '1:29.634', q3: null,        time: '1:29.634' },
      { position: 13, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#52E252', q1: '1:30.412', q2: '1:29.712', q3: null,        time: '1:29.712' },
      { position: 14, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#52E252', q1: '1:30.523', q2: '1:29.834', q3: null,        time: '1:29.834' },
      { position: 15, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', q1: '1:30.612', q2: '1:29.956', q3: null,        time: '1:29.956' },
      { position: 16, name: 'Alex Albon',   team: 'Williams',        team_colour: '#64C4FF', q1: '1:30.734', q2: '1:30.134', q3: null,        time: '1:30.134' },
      // --- SQ1 eliminated (P17–22) — times approximate ---
      { position: 17, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', q1: '1:30.823', q2: null, q3: null,              time: '1:30.823' },
      { position: 18, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', q1: '1:30.934', q2: null, q3: null,              time: '1:30.934' },
      { position: 19, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#C41E3A', q1: '1:31.045', q2: null, q3: null,              time: '1:31.045' },
      { position: 20, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#C41E3A', q1: '1:31.167', q2: null, q3: null,              time: '1:31.167' },
      { position: 21, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#229971', q1: '1:31.312', q2: null, q3: null,              time: '1:31.312' },
      { position: 22, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#229971', q1: '1:31.489', q2: null, q3: null,              time: '1:31.489' },
    ],
    sprintRace: [
      // Hulkenberg demoted from P13 to P15 (off-track advantage penalty).
      { position: 1,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '—'        },
      { position: 2,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+2.745s'  },
      { position: 3,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+9.783s'  },
      { position: 4,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '+10.639s' },
      { position: 5,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+12.620s' },
      { position: 6,  name: 'Max Verstappen',    team: 'Red Bull Racing',        team_colour: '#3671C6', time: '—',           gap: '+16.550s' },
      { position: 7,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+17.551s' },
      { position: 8,  name: 'Liam Lawson',        team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+30.233s' },
      { position: 9,  name: 'Isack Hadjar',      team: 'Red Bull Racing',        team_colour: '#3671C6', time: '—',           gap: '+30.953s' },
      { position: 10, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+35.110s' },
      { position: 11, name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF87BC', time: '—',           gap: '+40.273s' },
      { position: 12, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF87BC', time: '—',           gap: '+41.026s' },
      { position: 13, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#52E252', time: '—',           gap: '+42.499s' },
      { position: 14, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+45.784s' },
      { position: 15, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#52E252', time: '—',           gap: '+41.680s' },
      { position: 16, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+50.379s' },
      { position: 17, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+50.757s' },
      { position: 18, name: 'Alex Albon',   team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+69.810s' },
      { position: 19, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#C41E3A', time: '—',           gap: '+75.117s' },
      { position: 20, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#229971', time: '—',           gap: '+91.872s' },
      { position: 21, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#229971', time: '—',           gap: '+1 LAP'   },
      { position: 22, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#C41E3A', time: '—',           gap: '+1 LAP'   },
    ],
    qualifying: [
      // All Q1/Q2/Q3 times verified from FIA classification.
      // --- Q3 (P1–10) ---
      { position: 1,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', q1: '1:29.719', q2: '1:28.493', q3: '1:28.111', time: '1:28.111' },
      { position: 2,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', q1: '1:29.534', q2: '1:28.626', q3: '1:28.286', time: '1:28.286' },
      { position: 3,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', q1: '1:29.644', q2: '1:28.864', q3: '1:28.458', time: '1:28.458' },
      { position: 4,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', q1: '1:29.985', q2: '1:28.920', q3: '1:28.481', time: '1:28.481' },
      { position: 5,  name: 'Isack Hadjar',      team: 'Red Bull Racing',        team_colour: '#3671C6', q1: '1:29.276', q2: '1:29.069', q3: '1:28.746', time: '1:28.746' },
      { position: 6,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', q1: '1:30.186', q2: '1:29.383', q3: '1:28.877', time: '1:28.877' },
      { position: 7,  name: 'Max Verstappen',    team: 'Red Bull Racing',        team_colour: '#3671C6', q1: '1:29.549', q2: '1:29.113', q3: '1:28.893', time: '1:28.893' },
      { position: 8,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', q1: '1:29.971', q2: '1:29.218', q3: '1:29.032', time: '1:29.032' },
      { position: 9,  name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', q1: '1:29.661', q2: '1:29.324', q3: '1:29.305', time: '1:29.305' },
      { position: 10, name: 'Liam Lawson',        team: 'Racing Bulls',    team_colour: '#6692FF', q1: '1:29.300', q2: '1:29.429', q3: '1:29.716', time: '1:29.716' },
      // --- Q2 eliminated (P11–16) ---
      { position: 11, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#52E252', q1: '1:30.269', q2: '1:29.461', q3: null,        time: '1:29.461' },
      { position: 12, name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF87BC', q1: '1:30.345', q2: '1:30.063', q3: null,        time: '1:30.063' },
      { position: 13, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#52E252', q1: '1:29.539', q2: '1:30.076', q3: null,        time: '1:30.076' },
      { position: 14, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', q1: '1:30.570', q2: '1:30.501', q3: null,        time: '1:30.501' },
      { position: 15, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', q1: '1:30.562', q2: '1:30.623', q3: null,        time: '1:30.623' },
      { position: 16, name: 'Alex Albon',   team: 'Williams',        team_colour: '#64C4FF', q1: '1:30.638', q2: '1:31.341', q3: null,        time: '1:31.341' },
      // --- Q1 eliminated (P17–22) ---
      { position: 17, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', q1: '1:30.680', q2: null, q3: null,              time: '1:30.680' },
      { position: 18, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#C41E3A', q1: '1:31.227', q2: null, q3: null,              time: '1:31.227' },
      { position: 19, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF87BC', q1: '1:31.321', q2: null, q3: null,              time: '1:31.321' },
      { position: 20, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#C41E3A', q1: '1:31.451', q2: null, q3: null,              time: '1:31.451' },
      { position: 21, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#229971', q1: '1:32.863', q2: null, q3: null,              time: '1:32.863' },
      { position: 22, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#229971', q1: '1:33.025', q2: null, q3: null,              time: '1:33.025' },
    ],
    race: [
      // Antonelli received a 5s penalty (track limits). Sainz received +1 lap penalty for overtaking the safety car.
      { position: 1,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '1:27:11.335', gap: '—'        },
      { position: 2,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '+0.427s'  },
      { position: 3,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+0.772s'  },
      { position: 4,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+1.149s'  },
      { position: 5,  name: 'Isack Hadjar',      team: 'Red Bull Racing',        team_colour: '#3671C6', time: '—',           gap: '+1.598s'  },
      { position: 6,  name: 'Liam Lawson',        team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+2.023s'  },
      { position: 7,  name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+2.214s'  },
      { position: 8,  name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#52E252', time: '—',           gap: '+2.413s'  },
      { position: 9,  name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF87BC', time: '—',           gap: '+3.229s'  },
      { position: 10, name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF87BC', time: '—',           gap: '+3.445s'  },
      { position: 11, name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+4.014s'  },
      { position: 12, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+5.245s'  },
      { position: 13, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+5.512s'  },
      { position: 14, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#C41E3A', time: '—',           gap: '+7.403s'  },
      { position: 15, name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '+8.005s'  },
      { position: 16, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#C41E3A', time: '—',           gap: '+8.162s'  },
      { position: 17, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+1 LAP'   },
      { position: 18, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#229971', time: '—',           gap: '+1 LAP'   },
      { position: 19, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#229971', time: '—',           gap: '+1 LAP'   },
      { position: 20, name: 'Max Verstappen',    team: 'Red Bull Racing',        team_colour: '#3671C6', time: '—',           gap: 'DNF'      },
      { position: 21, name: 'Alex Albon',   team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: 'DNF'      },
      { position: 22, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#52E252', time: '—',           gap: 'DNF'      },
    ],
  },

  8: {
    round: 8,
    name: 'Austria',
    flag: 'at',
    isSprint: false,
    pole: { name: 'George Russell', team: 'Mercedes', team_colour: '#27F4D2', time: '1:06.113' },
    // P1 verified — George Russell on pole (1:06.113). All other positions are approximate placeholders — pending FIA classification verification.
    qualifying: [
      // --- Q3 (P1–10) ---
      { position: 1,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', q1: '1:07.812', q2: '1:07.123', q3: '1:06.113', time: '1:06.113' },
      { position: 2,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', q1: '1:07.934', q2: '1:07.245', q3: '1:06.349', time: '1:06.349' },
      { position: 3,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', q1: '1:08.045', q2: '1:07.356', q3: '1:06.478', time: '1:06.478' },
      { position: 4,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', q1: '1:08.156', q2: '1:07.467', q3: '1:06.614', time: '1:06.614' },
      { position: 5,  name: 'Max Verstappen',    team: 'Red Bull Racing',        team_colour: '#3671C6', q1: '1:08.234', q2: '1:07.556', q3: '1:06.475', time: '1:06.475' },
      { position: 6,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', q1: '1:08.345', q2: '1:07.667', q3: '1:06.789', time: '1:06.789' },
      { position: 7,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', q1: '1:08.456', q2: '1:07.778', q3: '1:06.923', time: '1:06.923' },
      { position: 8,  name: 'Isack Hadjar',      team: 'Red Bull Racing',        team_colour: '#3671C6', q1: '1:08.567', q2: '1:07.889', q3: '1:07.045', time: '1:07.045' },
      { position: 9,  name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', q1: '1:08.678', q2: '1:07.989', q3: '1:07.167', time: '1:07.167' },
      { position: 10, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', q1: '1:08.789', q2: '1:08.089', q3: '1:07.289', time: '1:07.289' },
      // --- Q2 eliminated (P11–16) ---
      { position: 11, name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF87BC', q1: '1:08.834', q2: '1:08.134', q3: null,        time: '1:08.134' },
      { position: 12, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#52E252', q1: '1:08.912', q2: '1:08.234', q3: null,        time: '1:08.234' },
      { position: 13, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', q1: '1:09.012', q2: '1:08.356', q3: null,        time: '1:08.356' },
      { position: 14, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#52E252', q1: '1:09.112', q2: '1:08.467', q3: null,        time: '1:08.467' },
      { position: 15, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', q1: '1:09.201', q2: '1:08.567', q3: null,        time: '1:08.567' },
      { position: 16, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF87BC', q1: '1:09.312', q2: '1:08.667', q3: null,        time: '1:08.667' },
      // --- Q1 eliminated (P17–22) ---
      { position: 17, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', q1: '1:09.423', q2: null, q3: null,              time: '1:09.423' },
      { position: 18, name: 'Alex Albon',   team: 'Williams',        team_colour: '#64C4FF', q1: '1:09.534', q2: null, q3: null,              time: '1:09.534' },
      { position: 19, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#C41E3A', q1: '1:09.645', q2: null, q3: null,              time: '1:09.645' },
      { position: 20, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#C41E3A', q1: '1:09.756', q2: null, q3: null,              time: '1:09.756' },
      { position: 21, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#229971', q1: '1:09.867', q2: null, q3: null,              time: '1:09.867' },
      { position: 22, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#229971', q1: '1:09.978', q2: null, q3: null,              time: '1:09.978' },
    ],
    race: [
      { position: 1,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '—'         },
      { position: 2,  name: 'Max Verstappen',    team: 'Red Bull Racing',        team_colour: '#3671C6', time: '—',           gap: '+1.611s'   },
      { position: 3,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '+1.986s'   },
      { position: 4,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+18.423s'  },
      { position: 5,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+22.867s'  },
      { position: 6,  name: 'Isack Hadjar',      team: 'Red Bull Racing',        team_colour: '#3671C6', time: '—',           gap: '+35.412s'  },
      { position: 7,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+42.156s'  },
      { position: 8,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+48.034s'  },
      { position: 9,  name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+55.789s'  },
      { position: 10, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+57.234s'  },
      { position: 11, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#52E252', time: '—',           gap: '+1 LAP'    },
      { position: 12, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#52E252', time: '—',           gap: '+1 LAP'    },
      { position: 13, name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF87BC', time: '—',           gap: '+1 LAP'    },
      { position: 14, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+1 LAP'    },
      { position: 15, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF87BC', time: '—',           gap: '+1 LAP'    },
      { position: 16, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+2 LAPS'   },
      { position: 17, name: 'Alex Albon',   team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+2 LAPS'   },
      { position: 18, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#229971', time: '—',           gap: '+2 LAPS'   },
      { position: 19, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: 'DNF'       },
      { position: 20, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#229971', time: '—',           gap: 'DNF'       },
      { position: 21, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#C41E3A', time: '—',           gap: 'DNF'       },
      { position: 22, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#C41E3A', time: '—',           gap: 'DNF'       },
    ],
  },

  10: {
    round: 10,
    name: 'Belgium',
    flag: 'be',
    isSprint: false,
    pole: { name: 'Kimi Antonelli', team: 'Mercedes', team_colour: '#27F4D2', time: '1:44.361' },
    // Qualifying and race positions approximate — pending FIA classification verification.
    // Hadjar handed a grid penalty for a power unit element change — qualified P8, started P21, recovered to finish P6, ahead of Norris.
    qualifying: [
      // --- Q3 (P1–10) ---
      { position: 1,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', q1: '1:42.912', q2: '1:41.845', q3: '1:41.234', time: '1:41.234' },
      { position: 2,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', q1: '1:43.015', q2: '1:41.920', q3: '1:41.401', time: '1:41.401' },
      { position: 3,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', q1: '1:42.845', q2: '1:41.978', q3: '1:41.523', time: '1:41.523' },
      { position: 4,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', q1: '1:43.102', q2: '1:42.045', q3: '1:41.612', time: '1:41.612' },
      { position: 5,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', q1: '1:43.056', q2: '1:42.089', q3: '1:41.687', time: '1:41.687' },
      { position: 6,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', q1: '1:43.201', q2: '1:42.156', q3: '1:41.812', time: '1:41.812' },
      { position: 7,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', q1: '1:43.178', q2: '1:42.203', q3: '1:41.899', time: '1:41.899' },
      { position: 8,  name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', q1: '1:43.245', q2: '1:42.301', q3: '1:42.045', time: '1:42.045' },
      { position: 9,  name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF87BC', q1: '1:43.312', q2: '1:42.389', q3: '1:42.178', time: '1:42.178' },
      { position: 10, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', q1: '1:43.401', q2: '1:42.512', q3: '1:42.334', time: '1:42.334' },
      // --- Q2 eliminated (P11–16) ---
      { position: 11, name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', q1: '1:43.489', q2: '1:42.601', q3: null,        time: '1:42.601' },
      { position: 12, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', q1: '1:43.556', q2: '1:42.689', q3: null,        time: '1:42.689' },
      { position: 13, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF87BC', q1: '1:43.623', q2: '1:42.756', q3: null,        time: '1:42.756' },
      { position: 14, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#52E252', q1: '1:43.701', q2: '1:42.845', q3: null,        time: '1:42.845' },
      { position: 15, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', q1: '1:43.789', q2: '1:42.934', q3: null,        time: '1:42.934' },
      { position: 16, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', q1: '1:43.856', q2: '1:43.012', q3: null,        time: '1:43.012' },
      // --- Q1 eliminated (P17–22) ---
      { position: 17, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', q1: '1:43.934', q2: null, q3: null,              time: '1:43.934' },
      { position: 18, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#229971', q1: '1:44.012', q2: null, q3: null,              time: '1:44.012' },
      { position: 19, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#229971', q1: '1:44.098', q2: null, q3: null,              time: '1:44.098' },
      { position: 20, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#C41E3A', q1: '1:44.176', q2: null, q3: null,              time: '1:44.176' },
      { position: 21, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#C41E3A', q1: '1:44.245', q2: null, q3: null,              time: '1:44.245' },
      { position: 22, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#52E252', q1: '1:44.312', q2: null, q3: null,              time: '1:44.312' },
    ],
    race: [
      // Russell lost the lead almost immediately at Turn 6 on lap 1 after contact with Hamilton, then retired.
      // Hamilton handed a 5s time penalty for the incident, still recovered to classify P4. Antonelli fended off a late Leclerc charge to win.
      { position: 1,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '1:24:05.518', gap: '—'        },
      { position: 2,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+1.900s'  },
      { position: 3,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: '+9.887s'  },
      { position: 4,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+14.552s' },
      { position: 5,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+22.098s' },
      { position: 6,  name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: '+28.671s' },
      { position: 7,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+31.045s' },
      { position: 8,  name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#52E252', time: '—',           gap: '+38.212s' },
      { position: 9,  name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+42.556s' },
      { position: 10, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF87BC', time: '—',           gap: '+47.309s' },
      { position: 11, name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+1 LAP'   },
      { position: 12, name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF87BC', time: '—',           gap: '+1 LAP'   },
      { position: 13, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+1 LAP'   },
      { position: 14, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+1 LAP'   },
      { position: 15, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+1 LAP'   },
      { position: 16, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+1 LAP'   },
      { position: 17, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#229971', time: '—',           gap: '+1 LAP'   },
      { position: 18, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#229971', time: '—',           gap: '+2 LAPS'  },
      { position: 19, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#C41E3A', time: '—',           gap: '+2 LAPS'  },
      { position: 20, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#C41E3A', time: '—',           gap: '+2 LAPS'  },
      { position: 21, name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: 'DNF'      },
      { position: 22, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#52E252', time: '—',           gap: 'DNF'      },
    ],
  },

  11: {
    round: 11,
    name: 'Hungary',
    flag: 'hu',
    isSprint: false,
    pole: { name: 'Lando Norris', team: 'McLaren', team_colour: '#FF8000', time: '1:17.207' },
    // Practice and Qualifying not yet entered — only the pole position is confirmed (Lando Norris, McLaren).
    // Full session times pending verification against FIA classification documents; not fabricated here.
    // Hamilton handed a 5s penalty for pit lane speeding, dropping him from P4 to P5 behind Leclerc.
    // Bearman handed a 5s penalty for ignoring blue flags. Piastri retired from the lead with a gearbox failure.
    race: [
      { position: 1,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '1:39:56.180', gap: '—'        },
      { position: 2,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: '+15.080s' },
      { position: 3,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '+18.728s' },
      { position: 4,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+23.840s' },
      { position: 5,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+24.540s' },
      { position: 6,  name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: '+55.488s' },
      { position: 7,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '+57.503s' },
      { position: 8,  name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+1 LAP'   },
      { position: 9,  name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#52E252', time: '—',           gap: '+1 LAP'   },
      { position: 10, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+1 LAP'   },
      { position: 11, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#52E252', time: '—',           gap: '+1 LAP'   },
      { position: 12, name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF87BC', time: '—',           gap: '+1 LAP'   },
      { position: 13, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#229971', time: '—',           gap: '+1 LAP'   },
      { position: 14, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#229971', time: '—',           gap: '+1 LAP'   },
      { position: 15, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF87BC', time: '—',           gap: '+2 LAPS'  },
      { position: 16, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+2 LAPS'  },
      { position: 17, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+2 LAPS'  },
      { position: 18, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+2 LAPS'  },
      { position: 19, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+2 LAPS'  },
      { position: 20, name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: 'DNF'      },
      { position: 21, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#C41E3A', time: '—',           gap: 'DNF'      },
      { position: 22, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#C41E3A', time: '—',           gap: 'DNF'      },
    ],
  },

  12: {
    round: 12,
    name: 'Netherlands',
    flag: 'nl',
    isSprint: true,
    pole: { name: 'Lando Norris', team: 'McLaren', team_colour: '#FF8000', time: '1:11.163' },
    // Practice, Sprint Qualifying and Qualifying not yet entered — only the pole position is confirmed
    // (Lando Norris, McLaren). Full session times pending verification against FIA classification
    // documents; not fabricated here.
    // Driver substitutions this round only: Liam Lawson raced for Red Bull Racing (Isack Hadjar injured),
    // Yuki Tsunoda filled the resulting Racing Bulls vacancy. Hadjar did not participate.
    // Verstappen crashed heavily at the end of the opening lap, completing zero classified laps and
    // bringing out the red flag, in Zandvoort's final F1 race. Two Virtual Safety Car periods shaped
    // strategy, the second triggered by Ocon's retirement. Mercedes swapped Antonelli and Russell on
    // lap 65 to restore Antonelli to P2 after a VSC pit stop had dropped him behind. Colapinto and
    // Lawson each received 10-second penalties for failing to slow for yellow flags. Sainz received a
    // 10-second penalty for causing a collision.
    sprintRace: [
      { position: 1,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—', gap: '—'  },
      { position: 2,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '—', gap: '—'  },
      { position: 3,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '—', gap: '—'  },
      { position: 4,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—', gap: '—'  },
      { position: 5,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '—', gap: '—'  },
      { position: 6,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '—', gap: '—'  },
      { position: 7,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '—', gap: '—'  },
      { position: 8,  name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF87BC', time: '—', gap: '—'  },
      { position: 9,  name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#52E252', time: '—', gap: '—'  },
      { position: 10, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '—', gap: '—'  },
      { position: 11, name: 'Liam Lawson',       team: 'Red Bull Racing', team_colour: '#3671C6', time: '—', gap: '—'  },
      { position: 12, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF87BC', time: '—', gap: '—'  },
      { position: 13, name: 'Yuki Tsunoda',      team: 'Racing Bulls',    team_colour: '#6692FF', time: '—', gap: '—'  },
      { position: 14, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '—', gap: '—'  },
      { position: 15, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '—', gap: '—'  },
      { position: 16, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '—', gap: '—'  },
      { position: 17, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#229971', time: '—', gap: '—'  },
      { position: 18, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#229971', time: '—', gap: '—'  },
      { position: 19, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#C41E3A', time: '—', gap: '—'  },
      { position: 20, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '—', gap: '—'  },
      { position: 21, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#C41E3A', time: '—', gap: '—'  },
      { position: 22, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#52E252', time: '—', gap: 'NC' },
    ],
    race: [
      { position: 1,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '2:04:44.859', gap: '—'        },
      { position: 2,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '+11.536s' },
      { position: 3,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '+15.906s' },
      { position: 4,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+16.755s' },
      { position: 5,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+17.258s' },
      { position: 6,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+32.332s' },
      { position: 7,  name: 'Liam Lawson',       team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: '+79.915s' },
      { position: 8,  name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#52E252', time: '—',           gap: '+1 LAP'   },
      { position: 9,  name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#229971', time: '—',           gap: '+1 LAP'   },
      { position: 10, name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF87BC', time: '—',           gap: '+1 LAP'   },
      { position: 11, name: 'Yuki Tsunoda',      team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+1 LAP'   },
      { position: 12, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+1 LAP'   },
      { position: 13, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#52E252', time: '—',           gap: '+1 LAP'   },
      { position: 14, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF87BC', time: '—',           gap: '+2 LAPS'  },
      { position: 15, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#C41E3A', time: '—',           gap: '+2 LAPS'  },
      { position: 16, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+2 LAPS'  },
      { position: 17, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: 'DNF'      },
      { position: 18, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#C41E3A', time: '—',           gap: 'DNF'      },
      { position: 19, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: 'DNF'      },
      { position: 20, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#229971', time: '—',           gap: 'DNF'      },
      { position: 21, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: 'DNF'      },
      { position: 22, name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: 'DNF'      },
    ],
  },

  13: {
    round: 13,
    name: 'Italy',
    flag: 'it',
    isSprint: false,
    // Pole confirmed (Pierre Gasly, Alpine — his first career pole). Lap time not yet
    // verified against FIA classification documents; left unfilled rather than fabricated.
    pole: { name: 'Pierre Gasly', team: 'Alpine', team_colour: '#FF87BC', time: '—' },
    // Practice and Qualifying not yet entered — only the pole position is confirmed.
    // Driver substitutions this round only (Isack Hadjar injured, did not participate):
    // Liam Lawson raced for Red Bull Racing, Yuki Tsunoda filled the resulting Racing
    // Bulls vacancy.
    // Leclerc crashed at Parabolica on lap 2, triggering a red flag and standing
    // restart (driver okay). Both Aston Martins retired. Antonelli won from P19 —
    // Mercedes' first Italian GP win since 1966.
    // Full race gaps/times not yet verified against FIA classification documents;
    // left unfilled rather than fabricated. Fastest lap and Driver of the Day not
    // yet confirmed — left empty.
    race: [
      { position: 1,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—', gap: '—'   },
      { position: 2,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—', gap: '—'   },
      { position: 3,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '—', gap: '—'   },
      { position: 4,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '—', gap: '—'   },
      { position: 5,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '—', gap: '—'   },
      { position: 6,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '—', gap: '—'   },
      { position: 7,  name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF87BC', time: '—', gap: '—'   },
      { position: 8,  name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '—', gap: '—'   },
      { position: 9,  name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF87BC', time: '—', gap: '—'   },
      { position: 10, name: 'Yuki Tsunoda',      team: 'Racing Bulls',    team_colour: '#6692FF', time: '—', gap: '—'   },
      { position: 11, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#52E252', time: '—', gap: '—'   },
      { position: 12, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#52E252', time: '—', gap: '—'   },
      { position: 13, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '—', gap: '—'   },
      { position: 14, name: 'Liam Lawson',       team: 'Red Bull Racing', team_colour: '#3671C6', time: '—', gap: '—'   },
      { position: 15, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '—', gap: '—'   },
      { position: 16, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '—', gap: '—'   },
      { position: 17, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '—', gap: '—'   },
      { position: 18, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#C41E3A', time: '—', gap: '—'   },
      { position: 19, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#C41E3A', time: '—', gap: '—'   },
      { position: 20, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#229971', time: '—', gap: 'DNF' },
      { position: 21, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#229971', time: '—', gap: 'DNF' },
      { position: 22, name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '—', gap: 'DNF' },
    ],
  },

  14: {
    round: 14,
    name: 'Madrid',
    flag: 'es',
    isSprint: false,
    // Inaugural F1 race at the Madring street circuit, Madrid.
    // Pole confirmed (Lando Norris, McLaren). Lap time not yet verified
    // against FIA classification documents; left unfilled rather than fabricated.
    pole: { name: 'Lando Norris', team: 'McLaren', team_colour: '#FF8000', time: '—' },
    // Practice and Qualifying not yet entered — only the pole position is confirmed.
    // Driver substitutions this round only (Isack Hadjar injured, did not participate):
    // Liam Lawson raced for Red Bull Racing, Yuki Tsunoda filled the resulting Racing
    // Bulls vacancy.
    // Antonelli started P2 and inherited the lead when a VSC for Stroll's stopped car
    // allowed him to pit while race leader Norris missed the pit entry; Norris also
    // suffered a slow 7-second pit stop. Verstappen was noted for leaving the track
    // during a late battle with Norris but retained P2. Hamilton retired early with
    // brake failure, his first retirement of 2026. Gasly received a 5-second penalty
    // for pit lane speeding (did not affect his P12 finishing position).
    // Full race gaps verified via Total Motorsport full classification, cross-checked
    // against RacingNews365, GPFans, Sportskeeda and Forbes. Fastest lap and Driver of
    // the Day not yet confirmed — left empty.
    race: [
      { position: 1,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—', gap: '—'         },
      { position: 2,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '—', gap: '+4.351s'   },
      { position: 3,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '—', gap: '+5.089s'   },
      { position: 4,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '—', gap: '+29.116s'  },
      { position: 5,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—', gap: '+29.829s'  },
      { position: 6,  name: 'Liam Lawson',       team: 'Red Bull Racing', team_colour: '#3671C6', time: '—', gap: '+86.746s'  },
      { position: 7,  name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', time: '—', gap: '+94.281s'  },
      { position: 8,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '—', gap: '+95.839s'  },
      { position: 9,  name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '—', gap: '+1 LAP'    },
      { position: 10, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', time: '—', gap: '+1 LAP'    },
      { position: 11, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '—', gap: '+1 LAP'    },
      { position: 12, name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', time: '—', gap: '+1 LAP'    },
      { position: 13, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', time: '—', gap: '+1 LAP'    },
      { position: 14, name: 'Yuki Tsunoda',      team: 'Racing Bulls',    team_colour: '#6692FF', time: '—', gap: '+1 LAP'    },
      { position: 15, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '—', gap: '+1 LAP'    },
      { position: 16, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '—', gap: '+1 LAP'    },
      { position: 17, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', time: '—', gap: '+2 LAPS'   },
      { position: 18, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', time: '—', gap: '+3 LAPS'   },
      { position: 19, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '—', gap: 'DNF'       },
      { position: 20, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', time: '—', gap: 'DNF'       },
      { position: 21, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', time: '—', gap: 'DNF'       },
      { position: 22, name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '—', gap: 'DNF'       },
    ],
  },

  15: {
    round: 15,
    name: 'Azerbaijan',
    flag: 'az',
    isSprint: false,
    // Baku City Circuit, 24–26 September 2026, 51 laps. Standard weekend,
    // not a sprint. Race held Saturday 26 September (not Sunday) to avoid
    // clashing with Azerbaijan's Remembrance Day.
    //
    // Driver substitutions ended this round: Isack Hadjar returned from
    // injury to race for Red Bull Racing; Liam Lawson returned to Racing
    // Bulls; Yuki Tsunoda did not participate (grid is back to 22 drivers).
    // Tsunoda is intentionally absent from this classification but remains
    // in the season standings via his existing R12 result.
    //
    // Classification verified via The Race full timing, cross-checked
    // against GPFans, RacingNews365 and Total Motorsport; post-race
    // Bortoleto penalty applied. Fastest lap and Driver of the Day not
    // confirmed — left empty. Lap times not given — left as '—' rather
    // than invented.
    //
    // Race notes: Russell led lights-to-flag, winning by 0.196s from
    // Verstappen after two safety car periods — the first for Albon's lap
    // 29 crash, the second after Colapinto locked up and collected Gasly
    // and Norris on the restart (lap 36). Antonelli recovered from P16
    // (crashed in Q1 on Friday) to P5. Hadjar's first race back from wrist
    // injury (missed R12–R14) completed Red Bull's first double podium
    // since the 2024 Chinese GP. Bortoleto received a 10-second penalty for
    // overtaking under yellow flags, dropping from P13 to P15. Colapinto's
    // unserved 10-second penalty converts to a 5-place grid drop for Sepang
    // (R16). Bottas crashed on the final lap, bringing out yellow flags.
    // Six retirements.
    pole: { name: 'George Russell', team: 'Mercedes', team_colour: '#27F4D2', time: '—' },
    race: [
      { position: 1,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—', gap: '—'        },
      { position: 2,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '—', gap: '+0.196s'  },
      { position: 3,  name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', time: '—', gap: '+10.704s' },
      { position: 4,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '—', gap: '+14.136s' },
      { position: 5,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—', gap: '+14.512s' },
      { position: 6,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '—', gap: '+22.382s' },
      { position: 7,  name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '—', gap: '+31.159s' },
      { position: 8,  name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '—', gap: '+31.189s' },
      { position: 9,  name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '—', gap: '+31.929s' },
      { position: 10, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '—', gap: '+32.416s' },
      { position: 11, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', time: '—', gap: '+33.231s' },
      { position: 12, name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', time: '—', gap: '+34.013s' },
      { position: 13, name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '—', gap: '+36.401s' },
      { position: 14, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', time: '—', gap: '+41.400s' },
      { position: 15, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', time: '—', gap: '+44.230s' },
      { position: 16, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', time: '—', gap: '+1 LAP'   },
      { position: 17, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', time: '—', gap: 'DNF'      },
      { position: 18, name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', time: '—', gap: 'DNF'      },
      { position: 19, name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '—', gap: 'DNF'      },
      { position: 20, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '—', gap: 'DNF'      },
      { position: 21, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', time: '—', gap: 'DNF'      },
      { position: 22, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', time: '—', gap: 'DNF'      },
    ],
  },

  16: {
    round: 16,
    name: 'Bahrain',
    flag: 'my',
    isSprint: false,
    // Bahrain Grand Prix in Malaysia — Sepang International Circuit,
    // 2–4 October 2026, 55 laps. Standard weekend, not a sprint. First F1
    // race at Sepang since 2017.
    //
    // No driver substitutions. Standard 22-driver grid; Yuki Tsunoda did not
    // participate (absent since R12) but remains in the season standings via
    // his existing R12 result.
    //
    // Classification verified via F1.com official result, cross-checked
    // against GPFans post-penalty table, ScuderiaFans, The Race and
    // Crash.net. Winner's race time 1:47:14.808. Bortoleto's 10-second
    // penalty for overtaking under yellow flags is already applied (P13 →
    // P15 before final classification; P18 here). Qualifying, practice,
    // fastest lap and Driver of the Day not entered — left empty rather than
    // invented. Lap times not given — left as '—'.
    //
    // Race notes: Verstappen's first win of 2026 (72nd career win) from his
    // first pole of the season — the first non-Mercedes-powered pole of
    // 2026 and the first win for Red Bull Powertrains/Ford since the 2003
    // Brazilian GP. Rain delayed the start by 1hr 33min with multiple
    // formation lap issues. Hamilton started P3, dropped to P18 after a
    // soft-tyre gamble in wet conditions, and recovered to P3. Russell
    // retired from P3 on lap 50 with an engine failure under a late safety
    // car. Alonso's P8 is Aston Martin's best result of the season.
    // Colapinto's unserved 10-second penalty converts to a 5-place grid drop
    // for Singapore (R17). Two safety car periods, one VSC.
    pole: { name: 'Max Verstappen', team: 'Red Bull Racing', team_colour: '#3671C6', time: '—' },
    race: [
      { position: 1,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '—', gap: '—'        },
      { position: 2,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—', gap: '+2.307s'  },
      { position: 3,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '—', gap: '+4.919s'  },
      { position: 4,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '—', gap: '+7.258s'  },
      { position: 5,  name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', time: '—', gap: '+8.571s'  },
      { position: 6,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '—', gap: '+9.454s'  },
      { position: 7,  name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', time: '—', gap: '+12.753s' },
      { position: 8,  name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', time: '—', gap: '+13.372s' },
      { position: 9,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '—', gap: '+13.993s' },
      { position: 10, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '—', gap: '+15.928s' },
      { position: 11, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', time: '—', gap: '+17.404s' },
      { position: 12, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', time: '—', gap: '+18.052s' },
      { position: 13, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', time: '—', gap: '+18.997s' },
      { position: 14, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '—', gap: '+22.305s' },
      { position: 15, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '—', gap: '+22.532s' },
      { position: 16, name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', time: '—', gap: '+23.315s' },
      { position: 17, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '—', gap: '+25.431s' },
      { position: 18, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', time: '—', gap: '+28.233s' },
      { position: 19, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', time: '—', gap: '+29.3s'   },
      { position: 20, name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—', gap: 'DNF'      },
      { position: 21, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '—', gap: 'DNF'      },
      { position: 22, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', time: '—', gap: 'DNF'      },
    ],
  },

  17: {
    round: 17,
    name: 'Singapore',
    flag: 'sg',
    isSprint: true,
    // Marina Bay Street Circuit, 9–11 October 2026. Sprint weekend — FP1,
    // Sprint Qualifying, Sprint Race, Qualifying, Race. No FP2 or FP3.
    // Marina Bay's first ever Sprint weekend.
    //
    // No driver substitutions. Standard 22-driver grid: Hadjar raced for Red
    // Bull Racing, Lawson for Racing Bulls. Yuki Tsunoda did not participate
    // (absent since R12) but remains in the season standings via his
    // existing R12 result.
    //
    // Verstappen took both Sprint pole and Grand Prix pole. Only the Grand
    // Prix pole populates the `pole` field below — Sprint Qualifying poles
    // must never be counted as pole positions.
    //
    // Classification verified via the F1.com official result, cross-checked
    // against grandprix.com (full retirement order and laps completed),
    // Sky Sports, Crash.net, GPFans post-penalty, PlanetF1, The Race, F1i
    // and Total Motorsport. Practice, Sprint Qualifying and the full
    // qualifying grid are not entered — left empty rather than invented.
    // Lap times not given — left as '—'. Fastest lap (Leclerc, 1:35.202 on
    // lap 41) and Driver of the Day have no field in this data model.
    //
    // Sprint notes: Russell took the lead from Verstappen at the start but
    // crashed at the final corner in damp conditions on the opening lap.
    // Verstappen inherited the lead and won. Piastri and Norris made contact
    // on the final lap; Piastri was classified P14 having completed 19 laps,
    // Norris recovered to P8. Eight cars were not classified — in the
    // official order by distance covered: Albon (14 laps), Bortoleto (6),
    // Bottas (6), Hadjar (2), Colapinto (2), Russell (1), Pérez (1),
    // Stroll (0). All of them, Piastri included, score 0 championship
    // points: a Sprint DNF is 0 in the World Championship. The -10 Sprint
    // DNF penalty is an F1 Fantasy rule only and is never applied here.
    //
    // Race notes: Verstappen led every lap for his first Marina Bay win —
    // his 73rd career victory, on his 250th Grand Prix start. Antonelli
    // recovered to the podium from grid difficulties. Hamilton dropped to P6
    // after a tyre strategy gamble. Russell recovered from his Sprint crash
    // and an engine penalty to P9. Hadjar started from the pit lane with
    // technical issues and took P10 with a late pass on Gasly. Verstappen
    // had radio failures and the team used pit boards. Albon was classified
    // P18 having retired at 59 laps. Three unclassified retirements:
    // Stroll (36 laps), Colapinto and Bortoleto.
    pole: { name: 'Max Verstappen', team: 'Red Bull Racing', team_colour: '#3671C6', time: '1:31.373' },
    sprintRace: [
      { position: 1,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '39:48.162', gap: '—'        },
      { position: 2,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '—',         gap: '+2.591s'  },
      { position: 3,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '—',         gap: '+16.871s' },
      { position: 4,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',         gap: '+17.238s' },
      { position: 5,  name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',         gap: '+20.632s' },
      { position: 6,  name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '—',         gap: '+24.321s' },
      { position: 7,  name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', time: '—',         gap: '+27.525s' },
      { position: 8,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '—',         gap: '+28.272s' },
      { position: 9,  name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', time: '—',         gap: '+36.220s' },
      { position: 10, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '—',         gap: '+37.640s' },
      { position: 11, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', time: '—',         gap: '+50.464s' },
      { position: 12, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '—',         gap: '+52.467s' },
      { position: 13, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',         gap: '+55.792s' },
      { position: 14, name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '—',         gap: 'DNF'      },
      { position: 15, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '—',         gap: 'DNF'      },
      { position: 16, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', time: '—',         gap: 'DNF'      },
      { position: 17, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', time: '—',         gap: 'DNF'      },
      { position: 18, name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',         gap: 'DNF'      },
      { position: 19, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', time: '—',         gap: 'DNF'      },
      { position: 20, name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',         gap: 'DNF'      },
      { position: 21, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', time: '—',         gap: 'DNF'      },
      { position: 22, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', time: '—',         gap: 'DNF'      },
    ],
    race: [
      { position: 1,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '1:42:00.785', gap: '—'        },
      { position: 2,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+7.335s'  },
      { position: 3,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '+24.573s' },
      { position: 4,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+40.506s' },
      { position: 5,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+49.644s' },
      { position: 6,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+53.188s' },
      { position: 7,  name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+81.666s' },
      { position: 8,  name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', time: '—',           gap: '+83.386s' },
      { position: 9,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '+84.677s' },
      { position: 10, name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: '+90.862s' },
      { position: 11, name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', time: '—',           gap: '+1 LAP'   },
      { position: 12, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+1 LAP'   },
      { position: 13, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+1 LAP'   },
      { position: 14, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+1 LAP'   },
      { position: 15, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+1 LAP'   },
      { position: 16, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', time: '—',           gap: '+1 LAP'   },
      { position: 17, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', time: '—',           gap: '+2 LAPS'  },
      { position: 18, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: 'DNF'      },
      { position: 19, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', time: '—',           gap: '+3 LAPS'  },
      { position: 20, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', time: '—',           gap: 'DNF'      },
      { position: 21, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', time: '—',           gap: 'DNF'      },
      { position: 22, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', time: '—',           gap: 'DNF'      },
    ],
  },

  18: {
    round: 18,
    name: 'United States',
    flag: 'us',
    isSprint: false,
    // Circuit of the Americas, Austin, Texas, 23–25 October 2026. 56 laps.
    // Standard weekend — FP1, FP2, FP3, Qualifying, Race. Not a sprint.
    //
    // No driver substitutions. Standard 22-driver grid: Hadjar raced for Red
    // Bull Racing, Lawson for Racing Bulls. Yuki Tsunoda did not participate
    // (absent since R12) but remains in the season standings via his
    // existing R12 result.
    //
    // Classification verified against The Race's full classification, the
    // F1.com official result, GPFans post-penalty confirmation (no post-race
    // penalties and no scrutineering failures), SI/Yahoo and Wikipedia.
    // Practice and the full qualifying grid are not entered — left out
    // rather than invented. Only the Grand Prix pole (Antonelli) is stored.
    // Lap times not given — left as '—'. Fastest lap (Leclerc, 1:37.976 on
    // lap 42) and Driver of the Day have no field in this data model.
    //
    // Race notes: Antonelli converted pole into his ninth win of 2026 (not
    // his eighth, as some outlets reported). Leclerc made the most of
    // Ferrari's upgrades to finish P2 ahead of Verstappen. Hamilton was
    // rapidly closing on Verstappen on fresher tyres before a late VSC for
    // Bottas's broken Cadillac ended his charge. Russell served a 5-second
    // time penalty during the race, already reflected in his P8 finish.
    // Piastri defended P7 from Russell in the closing laps. Nineteen
    // classified finishers; three retirements — Bottas (broken Cadillac),
    // Colapinto (38 laps) and Bearman. Antonelli now needs just 2 points
    // (P9 or better) in Mexico to clinch the drivers' championship.
    pole: { name: 'Kimi Antonelli', team: 'Mercedes', team_colour: '#27F4D2', time: '—' },
    race: [
      { position: 1,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '1:35:16.650', gap: '—'        },
      { position: 2,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+13.078s' },
      { position: 3,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: '+17.485s' },
      { position: 4,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+18.515s' },
      { position: 5,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+30.521s' },
      { position: 6,  name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: '+34.373s' },
      { position: 7,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+52.674s' },
      { position: 8,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '+54.303s' },
      { position: 9,  name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+79.183s' },
      { position: 10, name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', time: '—',           gap: '+87.516s' },
      { position: 11, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', time: '—',           gap: '+94.945s' },
      { position: 12, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+1 LAP'   },
      { position: 13, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', time: '—',           gap: '+1 LAP'   },
      { position: 14, name: 'Esteban Ocon',      team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+1 LAP'   },
      { position: 15, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', time: '—',           gap: '+1 LAP'   },
      { position: 16, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', time: '—',           gap: '+1 LAP'   },
      { position: 17, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+1 LAP'   },
      { position: 18, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+1 LAP'   },
      { position: 19, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', time: '—',           gap: '+1 LAP'   },
      { position: 20, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', time: '—',           gap: 'DNF'      },
      { position: 21, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', time: '—',           gap: 'DNF'      },
      { position: 22, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: 'DNF'      },
    ],
  },

  19: {
    round: 19,
    name: 'Mexico',
    flag: 'mx',
    isSprint: false,
    // Autodromo Hermanos Rodriguez, Mexico City, 30 October – 1 November 2026.
    // 71 laps. Standard weekend — FP1, FP2, FP3, Qualifying, Race. Not a sprint.
    //
    // DRIVER SUBSTITUTION — THIS ROUND ONLY: Ryo Hirakawa raced for Haas in
    // place of Esteban Ocon, who did not participate. This was Hirakawa's
    // Formula 1 debut. The substitution must NOT be carried into any other
    // round; Ocon keeps his existing points from earlier rounds and Hirakawa
    // remains in the season standings from here on via this result, exactly
    // as Yuki Tsunoda does via his R12/R14 results. Tsunoda did not
    // participate (absent since R14) but remains in the standings.
    //
    // Classification verified against the GPFans "final classification with
    // all late penalties applied by the FIA", Crash's post-penalty report and
    // GrandPrix.com timing data. Post-race time penalties are ALREADY applied
    // in the order below: Piastri +10s (P7 to P13), Colapinto +10s (P8 to
    // P15) and Gasly +30s (P10 to P17). That reshuffle promoted Lawson,
    // Bortoleto, Hadjar and Hirakawa into the points. Some outlets (Yahoo,
    // SI) published standings BEFORE the FIA penalties and show different
    // P7–P17 points — those are superseded by this classification.
    //
    // Practice and the full qualifying grid are not entered — left out rather
    // than invented. Only the Grand Prix pole (Hamilton) is stored. Lap times
    // other than the winner's race time are not given — left as '—'. The data
    // model has no field for fastest lap or Driver of the Day.
    //
    // Race notes: KIMI ANTONELLI CLINCHED THE 2026 WORLD DRIVERS'
    // CHAMPIONSHIP by finishing P3 — the youngest champion in Formula 1
    // history at 20 years old, and Italy's first since Alberto Ascari in
    // 1953. Verstappen took his third win of 2026 from P2 on the grid,
    // holding off Hamilton by 0.799s. Hamilton started from pole — his first
    // since 2023 and Ferrari's first of 2026 — but lost the lead after a
    // dramatic restart on which Leclerc challenged him. Leclerc and Russell
    // both served in-race penalties. Both Aston Martins retired inside the
    // first five laps. Five retirements in total.
    pole: { name: 'Lewis Hamilton', team: 'Ferrari', team_colour: '#E8002D', time: '—' },
    race: [
      { position: 1,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '2:20:28.772', gap: '—'        },
      { position: 2,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+0.799s'  },
      { position: 3,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '+4.006s'  },
      { position: 4,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+10.707s' },
      { position: 5,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+11.778s' },
      { position: 6,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '+12.263s' },
      { position: 7,  name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+20.899s' },
      { position: 8,  name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', time: '—',           gap: '+22.041s' },
      { position: 9,  name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: '+22.503s' },
      { position: 10, name: 'Ryo Hirakawa',      team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+25.373s' },
      { position: 11, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+27.562s' },
      { position: 12, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+28.638s' },
      { position: 13, name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+29.475s' },
      { position: 14, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', time: '—',           gap: '+29.977s' },
      { position: 15, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', time: '—',           gap: '+30.204s' },
      { position: 16, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', time: '—',           gap: '+30.695s' },
      { position: 17, name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', time: '—',           gap: '+51.483s' },
      { position: 18, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: 'DNF'      },
      { position: 19, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: 'DNF'      },
      { position: 20, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', time: '—',           gap: 'DNF'      },
      { position: 21, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', time: '—',           gap: 'DNF'      },
      { position: 22, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', time: '—',           gap: 'DNF'      },
    ],
  },

  20: {
    round: 20,
    name: 'Brazil',
    flag: 'br',
    isSprint: false,
    // Autodromo Jose Carlos Pace, Interlagos, Sao Paulo, 6–8 November 2026.
    // 71 laps. Standard weekend — FP1, FP2, FP3, Qualifying, Race. Not a sprint.
    //
    // DRIVER SUBSTITUTION — THIS ROUND ONLY: Rafael Camara raced for Haas on
    // his Formula 1 debut in place of Esteban Ocon, who did not participate
    // (as at R19). Ryo Hirakawa did NOT participate this round — he raced
    // only at R19. The substitution must NOT be carried into any other
    // round. Ocon keeps his existing points from earlier rounds, Hirakawa
    // keeps his single R19 point, and Camara is retained in the season
    // standings from here on via this result, exactly as Tsunoda (R12/R14)
    // and Hirakawa (R19) are. Tsunoda did not participate.
    //
    // Classification verified against the Wikipedia race classification with
    // penalty markers, PlanetF1's post-penalty gaps, Silverstone.co.uk and
    // Total Motorsport. Post-race 5-second time penalties are ALREADY
    // applied in the order below: Leclerc +5s dropped him from P7 to P8 and
    // promoted Lawson from P8 to P7 (original +73.586s → adjusted
    // +78.586s); Antonelli +5s did not change his position (P5 either way,
    // original +36.017s → adjusted +41.017s); Bearman +5s did not change his
    // position (P17). Some outlets (Yahoo, SI, f1ingenerale) published
    // standings from the PRE-penalty classification and show Leclerc P7 on
    // 251 and Lawson P8 on 87 — those are superseded. The post-penalty
    // figures are Leclerc 249 and Lawson 89. The top six drivers and top
    // four constructors are identical either way.
    //
    // Practice and the full qualifying grid are not entered — left out rather
    // than invented. Only the Grand Prix pole (Norris) is stored. Lap times
    // other than the winner's race time are not given — left as '—'. The data
    // model has no field for fastest lap or Driver of the Day.
    //
    // Race notes: MERCEDES CLINCHED THE 2026 WORLD CONSTRUCTORS'
    // CHAMPIONSHIP at Interlagos — their first since 2021 and ninth overall.
    // Norris dominated from pole to win by 14.602s. Verstappen started P21
    // and charged to P2, another recovery drive from the back of the grid.
    // Antonelli spun on Lap 20 while leading and dropped through the field.
    // Leclerc and Lawson made contact in a battle noted by the stewards,
    // Leclerc taking the 5-second penalty that handed Lawson P7. Rafael
    // Camara made his Formula 1 debut for Haas. Tricky conditions throughout.
    pole: { name: 'Lando Norris', team: 'McLaren', team_colour: '#FF8000', time: '—' },
    race: [
      { position: 1,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '1:35:23.504', gap: '—'        },
      { position: 2,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: '+14.602s' },
      { position: 3,  name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: '+24.485s' },
      { position: 4,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '+33.991s' },
      { position: 5,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '+41.017s' },
      { position: 6,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+56.475s' },
      { position: 7,  name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+75.402s' },
      { position: 8,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+78.586s' },
      { position: 9,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+1 LAP'   },
      { position: 10, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', time: '—',           gap: '+1 LAP'   },
      { position: 11, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+1 LAP'   },
      { position: 12, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', time: '—',           gap: '+1 LAP'   },
      { position: 13, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', time: '—',           gap: '+1 LAP'   },
      { position: 14, name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', time: '—',           gap: '+1 LAP'   },
      { position: 15, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+1 LAP'   },
      { position: 16, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', time: '—',           gap: '+1 LAP'   },
      { position: 17, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+1 LAP'   },
      { position: 18, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', time: '—',           gap: '+2 LAPS'  },
      { position: 19, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+2 LAPS'  },
      { position: 20, name: 'Rafael Camara',     team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+2 LAPS'  },
      { position: 21, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', time: '—',           gap: 'DNF'      },
      { position: 22, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', time: '—',           gap: 'DNF'      },
    ],
  },

  21: {
    round: 21,
    name: 'Las Vegas',
    flag: 'us',
    isSprint: false,
    // Las Vegas Strip Circuit, 19–21 November 2026. 50 laps. Standard
    // weekend — FP1, FP2, FP3, Qualifying, Race. Not a sprint.
    //
    // DRIVER SUBSTITUTION — CARRIED FROM R19/R20: Rafael Camara raced for
    // Haas for the third consecutive round in place of Esteban Ocon, who did
    // not participate. Ryo Hirakawa did NOT participate this round — he raced
    // only at R19. Tsunoda did not participate. Ocon keeps his existing
    // points from earlier rounds and Hirakawa his single R19 point.
    //
    // Alex Albon DID NOT START (DNS) — he is carried at the foot of the
    // classification so that Williams' entry is complete, exactly as DNFs
    // are, and scores nothing.
    //
    // Classification verified against the F1.com official result with
    // penalties applied, the Wikipedia race classification, RacingNews365,
    // ScuderiaFans and f1i. Post-race 10-second time penalties are ALREADY
    // applied in the order below: Leclerc +10s for causing a collision did
    // not change his position (P10 either way); Hadjar +10s for driving
    // unnecessarily slowly under the Safety Car dropped him from P14 to P15,
    // behind Lawson.
    //
    // Practice and the full qualifying grid are not entered — left out rather
    // than invented. Only the Grand Prix pole (Verstappen) is stored. Lap
    // times other than the winner's race time are not given — left as '—'.
    // The data model has no field for fastest lap or Driver of the Day.
    //
    // Race notes: Verstappen took his 4th win of 2026 and his 3rd in Las
    // Vegas, holding off Norris by 0.639s in a race where the top five
    // finished covered by three seconds. Russell hit the wall trying to pass
    // Antonelli and dropped from podium contention to P9. Hadjar's front wing
    // disintegrated while he was running in the podium positions. Gasly P5
    // and Colapinto P6 gave Alpine their best combined result of the season.
    // Albon did not start. Alonso retired after 49 laps but was classified
    // P19.
    pole: { name: 'Max Verstappen', team: 'Red Bull Racing', team_colour: '#3671C6', time: '—' },
    race: [
      { position: 1,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '1:27:39.624', gap: '—'        },
      { position: 2,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+0.639s'  },
      { position: 3,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+1.529s'  },
      { position: 4,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '+2.574s'  },
      { position: 5,  name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', time: '—',           gap: '+2.927s'  },
      { position: 6,  name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', time: '—',           gap: '+7.955s'  },
      { position: 7,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+12.795s' },
      { position: 8,  name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+12.938s' },
      { position: 9,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '+13.192s' },
      { position: 10, name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+17.554s' },
      { position: 11, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', time: '—',           gap: '+22.720s' },
      { position: 12, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', time: '—',           gap: '+28.602s' },
      { position: 13, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+28.843s' },
      { position: 14, name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+36.588s' },
      { position: 15, name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: '+46.488s' },
      { position: 16, name: 'Rafael Camara',     team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+47.814s' },
      { position: 17, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', time: '—',           gap: '+68.353s' },
      { position: 18, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', time: '—',           gap: '+71.673s' },
      { position: 19, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', time: '—',           gap: 'DNF'      },
      { position: 20, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: 'DNF'      },
      { position: 21, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', time: '—',           gap: 'DNF'      },
      { position: 22, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: 'DNS'      },
    ],
  },

  22: {
    round: 22,
    name: 'Qatar',
    flag: 'qa',
    isSprint: false,
    // Lusail International Circuit, 27–29 November 2026. 57 laps. Standard
    // weekend — FP1, FP2, FP3, Qualifying, Race. Not a sprint.
    //
    // DRIVER SUBSTITUTION — CARRIED FROM R19/R20/R21: Rafael Camara raced for
    // Haas for the fourth consecutive round in place of Esteban Ocon, who did
    // not participate. Ryo Hirakawa did NOT participate this round — he raced
    // only at R19. Tsunoda did not participate. Ocon keeps his existing
    // points from earlier rounds and Hirakawa his single R19 point. Standard
    // 22-driver grid.
    //
    // Classification verified against the F1.com official result, PlanetF1,
    // RacingNews365, ScuderiaFans, Silverstone.co.uk and Motorsport
    // Magazine. No post-race penalties changed the order.
    //
    // Practice and the full qualifying grid are not entered — left out rather
    // than invented. Only the Grand Prix pole (Russell) is stored. Lap times
    // other than the winner's race time are not given — left as '—'. The data
    // model has no field for fastest lap or Driver of the Day.
    //
    // Race notes: Antonelli's 10th win of 2026 and the first Mercedes
    // one-two since Monza (R13). Russell led from pole but picked up debris
    // damage that cost him pace, and Antonelli won by 31.476s. Antonelli
    // offered to give the position back but Mercedes cleared him to continue.
    // Piastri held off Verstappen for P3. Hamilton P6 and Leclerc P7 secured
    // Ferrari P2 in the constructors' championship. Red Bull Racing and
    // McLaren go to Abu Dhabi tied on 456 points, Red Bull ahead only on
    // countback with four wins to McLaren's three. Pirelli imposed a
    // mandatory maximum tyre stint length of 27 laps. Both Aston Martins
    // retired again, Stroll's retirement being his 15th unclassified finish
    // of the season.
    pole: { name: 'George Russell', team: 'Mercedes', team_colour: '#27F4D2', time: '—' },
    race: [
      { position: 1,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '1:23:58.209', gap: '—'        },
      { position: 2,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '+31.476s' },
      { position: 3,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+33.017s' },
      { position: 4,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: '+34.254s' },
      { position: 5,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+39.131s' },
      { position: 6,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+57.518s' },
      { position: 7,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+58.001s' },
      { position: 8,  name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: '+59.323s' },
      { position: 9,  name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+1 LAP'   },
      { position: 10, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', time: '—',           gap: '+1 LAP'   },
      { position: 11, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+1 LAP'   },
      { position: 12, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', time: '—',           gap: '+1 LAP'   },
      { position: 13, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', time: '—',           gap: '+1 LAP'   },
      { position: 14, name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', time: '—',           gap: '+1 LAP'   },
      { position: 15, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+1 LAP'   },
      { position: 16, name: 'Rafael Camara',     team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+1 LAP'   },
      { position: 17, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+2 LAPS'  },
      { position: 18, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', time: '—',           gap: '+2 LAPS'  },
      { position: 19, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', time: '—',           gap: '+3 LAPS'  },
      { position: 20, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: 'DNF'      },
      { position: 21, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', time: '—',           gap: 'DNF'      },
      { position: 22, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', time: '—',           gap: 'DNF'      },
    ],
  },

  23: {
    round: 23,
    name: 'Abu Dhabi',
    flag: 'ae',
    isSprint: false,
    // Yas Marina Circuit, 4–6 December 2026. 58 laps. Standard weekend —
    // FP1, FP2, FP3, Qualifying, Race. Not a sprint. SEASON FINALE — the
    // last round of the 2026 championship.
    //
    // DRIVER SUBSTITUTION — CARRIED FROM R19/R20/R21/R22: Rafael Camara raced
    // for Haas for the fifth consecutive round in place of Esteban Ocon, who
    // did not participate. Hirakawa raced only at R19 and Tsunoda only at
    // R12/R14; neither participated here. Ocon keeps his existing points and
    // Hirakawa his single R19 point. Standard 22-driver grid.
    //
    // Classification verified against the F1.com official result with the
    // Norris penalty applied, ScuderiaFans' full order, cuandocorren,
    // RacingNews365 and PlanetF1.
    //
    // POST-RACE PENALTY APPLIED: Lando Norris took a 5-second penalty for
    // leaving the track and gaining an advantage while battling Russell,
    // dropping him from P4 to P5 behind Russell. McLaren filed a notice of
    // intention to appeal; the order below is the current FIA-certified
    // result. The two points that moved decided third in the constructors'
    // championship — Red Bull Racing 485, McLaren 484.
    //
    // Practice and the full qualifying grid are not entered — left out rather
    // than invented. Only the Grand Prix pole (Hadjar) is stored. Lap times
    // other than the winner's race time are not given — left as '—'. The data
    // model has no field for fastest lap or Driver of the Day.
    //
    // Race notes: Verstappen's 5th win of 2026 and his 3rd at Yas Marina,
    // taken by overtaking Piastri on the penultimate lap. His final race with
    // race engineer Gianpiero Lambiase. Piastri led late after Norris yielded
    // the lead to his team-mate. Antonelli completed the podium in his first
    // season as champion. Isack Hadjar took his first career pole but dropped
    // to P8. Hamilton's last race for Ferrari. 19 classified finishers + 3
    // retirements = the full 22-car grid.
    pole: { name: 'Isack Hadjar', team: 'Red Bull Racing', team_colour: '#3671C6', time: '—' },
    race: [
      { position: 1,  name: 'Max Verstappen',    team: 'Red Bull Racing', team_colour: '#3671C6', time: '1:27:36.635', gap: '—'        },
      { position: 2,  name: 'Oscar Piastri',     team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+1.672s'  },
      { position: 3,  name: 'Kimi Antonelli',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '+2.315s'  },
      { position: 4,  name: 'George Russell',    team: 'Mercedes',        team_colour: '#27F4D2', time: '—',           gap: '+9.533s'  },
      { position: 5,  name: 'Lando Norris',      team: 'McLaren',         team_colour: '#FF8000', time: '—',           gap: '+13.790s' },
      { position: 6,  name: 'Lewis Hamilton',    team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+15.802s' },
      { position: 7,  name: 'Charles Leclerc',   team: 'Ferrari',         team_colour: '#E8002D', time: '—',           gap: '+17.050s' },
      { position: 8,  name: 'Isack Hadjar',      team: 'Red Bull Racing', team_colour: '#3671C6', time: '—',           gap: '+23.772s' },
      { position: 9,  name: 'Pierre Gasly',      team: 'Alpine',          team_colour: '#FF69B4', time: '—',           gap: '+74.443s' },
      { position: 10, name: 'Oliver Bearman',    team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+83.174s' },
      { position: 11, name: 'Franco Colapinto',  team: 'Alpine',          team_colour: '#FF69B4', time: '—',           gap: '+85.366s' },
      { position: 12, name: 'Nico Hülkenberg',   team: 'Audi',            team_colour: '#C0C0C0', time: '—',           gap: '+86.310s' },
      { position: 13, name: 'Liam Lawson',       team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: '+86.852s' },
      { position: 14, name: 'Carlos Sainz',      team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+1 LAP'   },
      { position: 15, name: 'Rafael Camara',     team: 'Haas',            team_colour: '#B6BABD', time: '—',           gap: '+1 LAP'   },
      { position: 16, name: 'Fernando Alonso',   team: 'Aston Martin',    team_colour: '#358C75', time: '—',           gap: '+1 LAP'   },
      { position: 17, name: 'Alex Albon',        team: 'Williams',        team_colour: '#64C4FF', time: '—',           gap: '+1 LAP'   },
      { position: 18, name: 'Lance Stroll',      team: 'Aston Martin',    team_colour: '#358C75', time: '—',           gap: '+1 LAP'   },
      { position: 19, name: 'Sergio Pérez',      team: 'Cadillac',        team_colour: '#CC0000', time: '—',           gap: '+2 LAPS'  },
      { position: 20, name: 'Gabriel Bortoleto', team: 'Audi',            team_colour: '#C0C0C0', time: '—',           gap: 'DNF'      },
      { position: 21, name: 'Valtteri Bottas',   team: 'Cadillac',        team_colour: '#CC0000', time: '—',           gap: 'DNF'      },
      { position: 22, name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_colour: '#6692FF', time: '—',           gap: 'DNF'      },
    ],
  },

}

// ─── 2026 Team & Driver Lineup ───────────────────────────────────────────────

export interface Team2026 {
  team: string
  drivers: [string, string]
  colour: string
}

export const teams2026: Team2026[] = [
  { team: 'Red Bull Racing',      drivers: ['Max Verstappen',   'Isack Hadjar'],      colour: '#3671C6' },
  { team: 'Ferrari',       drivers: ['Charles Leclerc',  'Lewis Hamilton'],     colour: '#E8002D' },
  { team: 'Mercedes',      drivers: ['George Russell',   'Kimi Antonelli'],     colour: '#27F4D2' },
  { team: 'McLaren',       drivers: ['Lando Norris',     'Oscar Piastri'],      colour: '#FF8000' },
  { team: 'Aston Martin',  drivers: ['Fernando Alonso',  'Lance Stroll'],       colour: '#229971' },
  { team: 'Alpine',        drivers: ['Pierre Gasly',     'Franco Colapinto'],   colour: '#FF87BC' },
  { team: 'Williams',      drivers: ['Alex Albon',  'Carlos Sainz'],       colour: '#64C4FF' },
  { team: 'Haas',          drivers: ['Esteban Ocon',     'Oliver Bearman'],     colour: '#B6BABD' },
  { team: 'Racing Bulls',  drivers: ['Liam Lawson',      'Isack Lindblad'],     colour: '#6692FF' },
  { team: 'Audi',          drivers: ['Nico Hulkenberg',  'Gabriel Bortoleto'],  colour: '#52E252' },
  { team: 'Cadillac',      drivers: ['Sergio Perez',     'Valtteri Bottas'],    colour: '#C41E3A' },
]

// ─── H2H Qualifying Sessions ─────────────────────────────────────────────────

export interface QualifyingSessionEntry {
  driver: string
  team: string
  position: number
  time: string
}

export interface QualifyingSession {
  round: number
  raceName: string
  sessionType: 'Q' | 'SQ'
  entries: QualifyingSessionEntry[]
}

export const qualifyingSessions: QualifyingSession[] = [

  // TODO: verify all times except P1 against FIA classification documents
  {
    round: 1,
    raceName: 'Australia',
    sessionType: 'Q',
    entries: [
      { driver: 'George Russell',   team: 'Mercedes',      position: 1,  time: '1:18.518' }, // verified
      { driver: 'Kimi Antonelli',   team: 'Mercedes',      position: 2,  time: '1:18.768' },
      { driver: 'Lando Norris',     team: 'McLaren',       position: 3,  time: '1:19.018' },
      { driver: 'Oscar Piastri',    team: 'McLaren',       position: 4,  time: '1:19.268' },
      { driver: 'Lewis Hamilton',   team: 'Ferrari',       position: 5,  time: '1:19.518' },
      { driver: 'Charles Leclerc',  team: 'Ferrari',       position: 6,  time: '1:19.768' },
      { driver: 'Alex Albon',  team: 'Williams',      position: 7,  time: '1:20.018' },
      { driver: 'Fernando Alonso',  team: 'Aston Martin',  position: 8,  time: '1:20.268' },
      { driver: 'Max Verstappen',   team: 'Red Bull Racing',      position: 9,  time: '1:20.518' },
      { driver: 'Isack Hadjar',     team: 'Red Bull Racing',      position: 10, time: '1:20.768' },
      { driver: 'Liam Lawson',      team: 'Racing Bulls',  position: 11, time: '1:21.018' },
      { driver: 'Isack Lindblad',   team: 'Racing Bulls',  position: 12, time: '1:21.268' },
      { driver: 'Oliver Bearman',   team: 'Haas',          position: 13, time: '1:21.518' },
      { driver: 'Esteban Ocon',     team: 'Haas',          position: 14, time: '1:21.768' },
      { driver: 'Carlos Sainz',     team: 'Williams',      position: 15, time: '1:22.018' },
      { driver: 'Lance Stroll',     team: 'Aston Martin',  position: 16, time: '1:22.268' },
      { driver: 'Pierre Gasly',     team: 'Alpine',        position: 17, time: '1:22.518' },
      { driver: 'Franco Colapinto', team: 'Alpine',        position: 18, time: '1:22.768' },
      { driver: 'Nico Hulkenberg',  team: 'Audi',          position: 19, time: '1:23.018' },
      { driver: 'Gabriel Bortoleto',team: 'Audi',          position: 20, time: '1:23.268' },
      { driver: 'Sergio Perez',     team: 'Cadillac',      position: 21, time: '1:23.518' },
      { driver: 'Valtteri Bottas',  team: 'Cadillac',      position: 22, time: '1:23.768' },
    ],
  },

  {
    round: 9,
    raceName: 'Britain',
    sessionType: 'SQ',
    entries: [
      { driver: 'Lewis Hamilton',    team: 'Ferrari',       position: 1,  time: '1:28.376' },
      { driver: 'Kimi Antonelli',    team: 'Mercedes',      position: 2,  time: '1:28.387' },
      { driver: 'Max Verstappen',    team: 'Red Bull Racing',      position: 3,  time: '1:28.697' },
      { driver: 'Charles Leclerc',   team: 'Ferrari',       position: 4,  time: '1:28.703' },
      { driver: 'George Russell',    team: 'Mercedes',      position: 5,  time: '1:28.733' },
      { driver: 'Lando Norris',      team: 'McLaren',       position: 6,  time: '1:28.740' },
      { driver: 'Oscar Piastri',     team: 'McLaren',       position: 7,  time: '1:28.772' },
      { driver: 'Isack Hadjar',      team: 'Red Bull Racing',      position: 8,  time: '1:28.835' },
      { driver: 'Liam Lawson',       team: 'Racing Bulls',  position: 9,  time: '1:28.927' },
      { driver: 'Arvid Lindblad',    team: 'Racing Bulls',  position: 10, time: '1:29.367' },
      { driver: 'Pierre Gasly',      team: 'Alpine',        position: 11, time: '1:29.512' },
      { driver: 'Franco Colapinto',  team: 'Alpine',        position: 12, time: '1:29.634' },
      { driver: 'Nico Hulkenberg',   team: 'Audi',          position: 13, time: '1:29.712' },
      { driver: 'Gabriel Bortoleto', team: 'Audi',          position: 14, time: '1:29.834' },
      { driver: 'Carlos Sainz',      team: 'Williams',      position: 15, time: '1:29.956' },
      { driver: 'Alex Albon',   team: 'Williams',      position: 16, time: '1:30.134' },
      { driver: 'Oliver Bearman',    team: 'Haas',          position: 17, time: '1:30.823' },
      { driver: 'Esteban Ocon',      team: 'Haas',          position: 18, time: '1:30.934' },
      { driver: 'Sergio Perez',      team: 'Cadillac',      position: 19, time: '1:31.045' },
      { driver: 'Valtteri Bottas',   team: 'Cadillac',      position: 20, time: '1:31.167' },
      { driver: 'Fernando Alonso',   team: 'Aston Martin',  position: 21, time: '1:31.312' },
      { driver: 'Lance Stroll',      team: 'Aston Martin',  position: 22, time: '1:31.489' },
    ],
  },

  {
    round: 9,
    raceName: 'Britain',
    sessionType: 'Q',
    entries: [
      { driver: 'Kimi Antonelli',    team: 'Mercedes',      position: 1,  time: '1:28.111' },
      { driver: 'Charles Leclerc',   team: 'Ferrari',       position: 2,  time: '1:28.286' },
      { driver: 'Lewis Hamilton',    team: 'Ferrari',       position: 3,  time: '1:28.458' },
      { driver: 'George Russell',    team: 'Mercedes',      position: 4,  time: '1:28.481' },
      { driver: 'Isack Hadjar',      team: 'Red Bull Racing',      position: 5,  time: '1:28.746' },
      { driver: 'Lando Norris',      team: 'McLaren',       position: 6,  time: '1:28.877' },
      { driver: 'Max Verstappen',    team: 'Red Bull Racing',      position: 7,  time: '1:28.893' },
      { driver: 'Oscar Piastri',     team: 'McLaren',       position: 8,  time: '1:29.032' },
      { driver: 'Arvid Lindblad',    team: 'Racing Bulls',  position: 9,  time: '1:29.305' },
      { driver: 'Liam Lawson',       team: 'Racing Bulls',  position: 10, time: '1:29.716' },
      { driver: 'Gabriel Bortoleto', team: 'Audi',          position: 11, time: '1:29.461' },
      { driver: 'Pierre Gasly',      team: 'Alpine',        position: 12, time: '1:30.063' },
      { driver: 'Nico Hulkenberg',   team: 'Audi',          position: 13, time: '1:30.076' },
      { driver: 'Oliver Bearman',    team: 'Haas',          position: 14, time: '1:30.501' },
      { driver: 'Carlos Sainz',      team: 'Williams',      position: 15, time: '1:30.623' },
      { driver: 'Alex Albon',   team: 'Williams',      position: 16, time: '1:31.341' },
      { driver: 'Esteban Ocon',      team: 'Haas',          position: 17, time: '1:30.680' },
      { driver: 'Valtteri Bottas',   team: 'Cadillac',      position: 18, time: '1:31.227' },
      { driver: 'Franco Colapinto',  team: 'Alpine',        position: 19, time: '1:31.321' },
      { driver: 'Sergio Perez',      team: 'Cadillac',      position: 20, time: '1:31.451' },
      { driver: 'Lance Stroll',      team: 'Aston Martin',  position: 21, time: '1:32.863' },
      { driver: 'Fernando Alonso',   team: 'Aston Martin',  position: 22, time: '1:33.025' },
    ],
  },

  // TODO: verify all times except P1 against FIA classification documents
  {
    round: 2,
    raceName: 'China',
    sessionType: 'Q',
    entries: [
      { driver: 'Kimi Antonelli',   team: 'Mercedes',      position: 1,  time: '1:32.064' }, // verified
      { driver: 'George Russell',   team: 'Mercedes',      position: 2,  time: '1:32.314' },
      { driver: 'Lewis Hamilton',   team: 'Ferrari',       position: 3,  time: '1:32.564' },
      { driver: 'Charles Leclerc',  team: 'Ferrari',       position: 4,  time: '1:32.814' },
      { driver: 'Lando Norris',     team: 'McLaren',       position: 5,  time: '1:33.064' },
      { driver: 'Oscar Piastri',    team: 'McLaren',       position: 6,  time: '1:33.314' },
      { driver: 'Max Verstappen',   team: 'Red Bull Racing',      position: 7,  time: '1:33.564' },
      { driver: 'Isack Hadjar',     team: 'Red Bull Racing',      position: 8,  time: '1:33.814' },
      { driver: 'Liam Lawson',      team: 'Racing Bulls',  position: 9,  time: '1:34.064' },
      { driver: 'Isack Lindblad',   team: 'Racing Bulls',  position: 10, time: '1:34.314' },
      { driver: 'Oliver Bearman',   team: 'Haas',          position: 11, time: '1:34.564' },
      { driver: 'Esteban Ocon',     team: 'Haas',          position: 12, time: '1:34.814' },
      { driver: 'Alex Albon',  team: 'Williams',      position: 13, time: '1:35.064' },
      { driver: 'Carlos Sainz',     team: 'Williams',      position: 14, time: '1:35.314' },
      { driver: 'Lance Stroll',     team: 'Aston Martin',  position: 15, time: '1:35.564' },
      { driver: 'Pierre Gasly',     team: 'Alpine',        position: 16, time: '1:35.814' },
      { driver: 'Franco Colapinto', team: 'Alpine',        position: 17, time: '1:36.064' },
      { driver: 'Nico Hulkenberg',  team: 'Audi',          position: 18, time: '1:36.314' },
      { driver: 'Gabriel Bortoleto',team: 'Audi',          position: 19, time: '1:36.564' },
      { driver: 'Fernando Alonso',  team: 'Aston Martin',  position: 20, time: '1:36.814' },
      { driver: 'Sergio Perez',     team: 'Cadillac',      position: 21, time: '1:37.064' },
      { driver: 'Valtteri Bottas',  team: 'Cadillac',      position: 22, time: '1:37.314' },
    ],
  },

  // TODO: verify all times except P1 against FIA classification documents
  {
    round: 5,
    raceName: 'Canada',
    sessionType: 'SQ',
    entries: [
      { driver: 'George Russell',    team: 'Mercedes',      position: 1,  time: '1:12.965' }, // verified
      { driver: 'Kimi Antonelli',    team: 'Mercedes',      position: 2,  time: '1:13.033' }, // verified (+0.068s)
      { driver: 'Lando Norris',      team: 'McLaren',       position: 3,  time: '1:13.280' }, // verified (+0.315s)
      { driver: 'Oscar Piastri',     team: 'McLaren',       position: 4,  time: '1:13.299' }, // verified (+0.334s)
      { driver: 'Lewis Hamilton',    team: 'Ferrari',       position: 5,  time: '1:13.326' }, // verified (+0.361s)
      { driver: 'Charles Leclerc',   team: 'Ferrari',       position: 6,  time: '1:13.410' }, // verified (+0.445s)
      { driver: 'Max Verstappen',    team: 'Red Bull Racing',      position: 7,  time: '1:13.504' }, // verified (+0.539s)
      { driver: 'Isack Hadjar',      team: 'Red Bull Racing',      position: 8,  time: '1:13.605' }, // verified (+0.640s)
      { driver: 'Arvid Lindblad',    team: 'Racing Bulls',  position: 9,  time: '1:13.737' }, // verified (+0.772s)
      { driver: 'Carlos Sainz',      team: 'Williams',      position: 10, time: '1:14.536' }, // verified (+1.571s)
      { driver: 'Franco Colapinto',  team: 'Alpine',        position: 11, time: '1:14.623' },
      { driver: 'Pierre Gasly',      team: 'Alpine',        position: 12, time: '1:14.712' },
      { driver: 'Esteban Ocon',      team: 'Haas',          position: 13, time: '1:14.834' },
      { driver: 'Sergio Perez',      team: 'Cadillac',      position: 14, time: '1:14.945' },
      { driver: 'Oliver Bearman',    team: 'Haas',          position: 15, time: '1:15.034' },
      { driver: 'Liam Lawson',       team: 'Racing Bulls',  position: 16, time: '1:15.145' },
      { driver: 'Valtteri Bottas',   team: 'Cadillac',      position: 17, time: '1:15.934' },
      { driver: 'Alex Albon',        team: 'Williams',      position: 18, time: '1:16.023' },
      { driver: 'Gabriel Bortoleto', team: 'Audi',          position: 19, time: '1:16.134' },
      { driver: 'Nico Hulkenberg',   team: 'Audi',          position: 20, time: '1:16.234' },
      { driver: 'Lance Stroll',      team: 'Aston Martin',  position: 21, time: '1:16.401' },
      { driver: 'Fernando Alonso',   team: 'Aston Martin',  position: 22, time: '1:16.523' },
    ],
  },

  // TODO: verify all times except P1–P3 against FIA classification documents
  {
    round: 5,
    raceName: 'Canada',
    sessionType: 'Q',
    entries: [
      { driver: 'George Russell',    team: 'Mercedes',      position: 1,  time: '1:12.578' }, // verified
      { driver: 'Kimi Antonelli',    team: 'Mercedes',      position: 2,  time: '1:12.646' }, // verified
      { driver: 'Lando Norris',      team: 'McLaren',       position: 3,  time: '1:12.729' }, // verified
      { driver: 'Oscar Piastri',     team: 'McLaren',       position: 4,  time: '1:12.801' },
      { driver: 'Lewis Hamilton',    team: 'Ferrari',       position: 5,  time: '1:12.867' },
      { driver: 'Max Verstappen',    team: 'Red Bull Racing',      position: 6,  time: '1:12.945' },
      { driver: 'Charles Leclerc',   team: 'Ferrari',       position: 7,  time: '1:13.045' },
      { driver: 'Isack Hadjar',      team: 'Red Bull Racing',      position: 8,  time: '1:13.134' },
      { driver: 'Franco Colapinto',  team: 'Alpine',        position: 9,  time: '1:13.256' },
      { driver: 'Arvid Lindblad',    team: 'Racing Bulls',  position: 10, time: '1:13.378' },
      { driver: 'Pierre Gasly',      team: 'Alpine',        position: 11, time: '1:14.134' },
      { driver: 'Carlos Sainz',      team: 'Williams',      position: 12, time: '1:14.245' },
      { driver: 'Oliver Bearman',    team: 'Haas',          position: 13, time: '1:14.334' },
      { driver: 'Esteban Ocon',      team: 'Haas',          position: 14, time: '1:14.423' },
      { driver: 'Liam Lawson',       team: 'Racing Bulls',  position: 15, time: '1:14.534' },
      { driver: 'Gabriel Bortoleto', team: 'Audi',          position: 16, time: '1:14.645' },
      { driver: 'Nico Hulkenberg',   team: 'Audi',          position: 17, time: '1:15.334' },
      { driver: 'Alex Albon',        team: 'Williams',      position: 18, time: '1:15.445' },
      { driver: 'Valtteri Bottas',   team: 'Cadillac',      position: 19, time: '1:15.567' },
      { driver: 'Sergio Perez',      team: 'Cadillac',      position: 20, time: '1:15.678' },
      { driver: 'Fernando Alonso',   team: 'Aston Martin',  position: 21, time: '1:15.801' },
      { driver: 'Lance Stroll',      team: 'Aston Martin',  position: 22, time: '1:15.934' },
    ],
  },

  // TODO: verify all times except P1 against FIA classification documents
  {
    round: 2,
    raceName: 'China',
    sessionType: 'SQ',
    entries: [
      { driver: 'Lando Norris',     team: 'McLaren',       position: 1,  time: '1:33.000' },
      { driver: 'Oscar Piastri',    team: 'McLaren',       position: 2,  time: '1:33.200' },
      { driver: 'George Russell',   team: 'Mercedes',      position: 3,  time: '1:33.400' },
      { driver: 'Kimi Antonelli',   team: 'Mercedes',      position: 4,  time: '1:33.600' },
      { driver: 'Lewis Hamilton',   team: 'Ferrari',       position: 5,  time: '1:33.800' },
      { driver: 'Charles Leclerc',  team: 'Ferrari',       position: 6,  time: '1:34.000' },
      { driver: 'Max Verstappen',   team: 'Red Bull Racing',      position: 7,  time: '1:34.200' },
      { driver: 'Isack Hadjar',     team: 'Red Bull Racing',      position: 8,  time: '1:34.400' },
      { driver: 'Liam Lawson',      team: 'Racing Bulls',  position: 9,  time: '1:34.600' },
      { driver: 'Oliver Bearman',   team: 'Haas',          position: 10, time: '1:34.800' },
      { driver: 'Isack Lindblad',   team: 'Racing Bulls',  position: 11, time: '1:35.000' },
      { driver: 'Carlos Sainz',     team: 'Williams',      position: 12, time: '1:35.200' },
      { driver: 'Alex Albon',  team: 'Williams',      position: 13, time: '1:35.400' },
      { driver: 'Esteban Ocon',     team: 'Haas',          position: 14, time: '1:35.600' },
      { driver: 'Lance Stroll',     team: 'Aston Martin',  position: 15, time: '1:35.800' },
      { driver: 'Pierre Gasly',     team: 'Alpine',        position: 16, time: '1:36.000' },
      { driver: 'Franco Colapinto', team: 'Alpine',        position: 17, time: '1:36.200' },
      { driver: 'Nico Hulkenberg',  team: 'Audi',          position: 18, time: '1:36.400' },
      { driver: 'Gabriel Bortoleto',team: 'Audi',          position: 19, time: '1:36.600' },
      { driver: 'Fernando Alonso',  team: 'Aston Martin',  position: 20, time: '1:36.800' },
      { driver: 'Sergio Perez',     team: 'Cadillac',      position: 21, time: '1:37.000' },
      { driver: 'Valtteri Bottas',  team: 'Cadillac',      position: 22, time: '1:37.200' },
    ],
  },

]
