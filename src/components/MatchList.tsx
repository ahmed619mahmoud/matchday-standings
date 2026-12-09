import type { Match, Team } from '../types'

interface Props {
  matches: Match[]
  teams: Team[]
  selectedTeamId: string | null
}

export function MatchList({ matches, teams, selectedTeamId }: Props) {
  const nameOf = (id: string) => teams.find((team) => team.id === id)?.name ?? 'Unknown'
  const visible = matches
    .slice()
    .sort((a, b) => b.playedOn.localeCompare(a.playedOn))
    .filter((match) => !selectedTeamId || match.homeId === selectedTeamId || match.awayId === selectedTeamId)
    .slice(0, 8)

  if (visible.length === 0) {
    return <p className="muted">No results for this team yet.</p>
  }

  return (
    <ul className="matches">
      {visible.map((match) => (
        <li key={match.id}>
          <span className="date">{match.playedOn}</span>
          <span className="side">{nameOf(match.homeId)}</span>
          <span className="score">
            {match.homeGoals} - {match.awayGoals}
          </span>
          <span className="side away">{nameOf(match.awayId)}</span>
        </li>
      ))}
    </ul>
  )
}
