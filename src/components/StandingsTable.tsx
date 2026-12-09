import type { TableRow } from '../types'

interface Props {
  rows: TableRow[]
  selectedTeamId: string | null
  onSelectTeam: (teamId: string) => void
}

const formLabel: Record<string, string> = { W: 'Win', D: 'Draw', L: 'Loss' }

export function StandingsTable({ rows, selectedTeamId, onSelectTeam }: Props) {
  return (
    <div className="table-wrap">
      <table className="standings">
        <thead>
          <tr>
            <th className="pos">#</th>
            <th className="team">Team</th>
            <th>P</th>
            <th>W</th>
            <th>D</th>
            <th>L</th>
            <th>GF</th>
            <th>GA</th>
            <th>GD</th>
            <th className="pts">Pts</th>
            <th className="form-col">Form</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr
              key={row.teamId}
              className={selectedTeamId === row.teamId ? 'selected' : undefined}
              onClick={() => onSelectTeam(row.teamId)}
            >
              <td className="pos">{index + 1}</td>
              <td className="team">
                <span className="badge">{row.short}</span>
                {row.name}
              </td>
              <td>{row.played}</td>
              <td>{row.won}</td>
              <td>{row.drawn}</td>
              <td>{row.lost}</td>
              <td>{row.goalsFor}</td>
              <td>{row.goalsAgainst}</td>
              <td>{row.goalDiff > 0 ? `+${row.goalDiff}` : row.goalDiff}</td>
              <td className="pts">{row.points}</td>
              <td className="form-col">
                {row.form.length === 0 ? (
                  <span className="muted">-</span>
                ) : (
                  row.form.map((result, i) => (
                    <span key={i} className={`pill ${result.toLowerCase()}`} title={formLabel[result]}>
                      {result}
                    </span>
                  ))
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
