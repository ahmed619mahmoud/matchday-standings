import type { Match, Result, TableRow, Team } from '../types'

interface Tally {
  team: Team
  played: number
  won: number
  drawn: number
  lost: number
  goalsFor: number
  goalsAgainst: number
}

function emptyTally(team: Team): Tally {
  return { team, played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0 }
}

function resultFor(goalsFor: number, goalsAgainst: number): Result {
  if (goalsFor > goalsAgainst) return 'W'
  if (goalsFor < goalsAgainst) return 'L'
  return 'D'
}

/** Last `limit` results for one team, most recent first. */
export function formGuide(matches: Match[], teamId: string, limit = 3): Result[] {
  return matches
    .filter((m) => m.homeId === teamId || m.awayId === teamId)
    .slice()
    .sort((a, b) => b.playedOn.localeCompare(a.playedOn))
    .slice(0, limit)
    .map((m) => {
      const isHome = m.homeId === teamId
      const scored = isHome ? m.homeGoals : m.awayGoals
      const conceded = isHome ? m.awayGoals : m.homeGoals
      return resultFor(scored, conceded)
    })
}

/**
 * Build the league table from raw results.
 * Order: points, then goal difference, then goals scored, then name.
 * Matches that reference an unknown team are ignored.
 */
export function computeStandings(teams: Team[], matches: Match[]): TableRow[] {
  const tallies = new Map<string, Tally>()
  for (const team of teams) tallies.set(team.id, emptyTally(team))

  for (const match of matches) {
    const home = tallies.get(match.homeId)
    const away = tallies.get(match.awayId)
    if (!home || !away) continue

    home.played += 1
    away.played += 1
    home.goalsFor += match.homeGoals
    home.goalsAgainst += match.awayGoals
    away.goalsFor += match.awayGoals
    away.goalsAgainst += match.homeGoals

    if (match.homeGoals > match.awayGoals) {
      home.won += 1
      away.lost += 1
    } else if (match.homeGoals < match.awayGoals) {
      away.won += 1
      home.lost += 1
    } else {
      home.drawn += 1
      away.drawn += 1
    }
  }

  return Array.from(tallies.values())
    .map<TableRow>((t) => ({
      teamId: t.team.id,
      name: t.team.name,
      short: t.team.short,
      played: t.played,
      won: t.won,
      drawn: t.drawn,
      lost: t.lost,
      goalsFor: t.goalsFor,
      goalsAgainst: t.goalsAgainst,
      goalDiff: t.goalsFor - t.goalsAgainst,
      points: t.won * 3 + t.drawn,
      form: formGuide(matches, t.team.id),
    }))
    .sort(
      (a, b) =>
        b.points - a.points ||
        b.goalDiff - a.goalDiff ||
        b.goalsFor - a.goalsFor ||
        a.name.localeCompare(b.name),
    )
}
