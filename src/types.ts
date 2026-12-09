export interface Team {
  id: string
  name: string
  short: string
}

export interface Match {
  id: string
  homeId: string
  awayId: string
  homeGoals: number
  awayGoals: number
  /** ISO date, used only for ordering the form guide */
  playedOn: string
}

export type Result = 'W' | 'D' | 'L'

export interface TableRow {
  teamId: string
  name: string
  short: string
  played: number
  won: number
  drawn: number
  lost: number
  goalsFor: number
  goalsAgainst: number
  goalDiff: number
  points: number
  /** most recent first, up to three results */
  form: Result[]
}
