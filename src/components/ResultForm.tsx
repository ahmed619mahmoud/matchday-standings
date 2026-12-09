import { useState } from 'react'
import type { Match, Team } from '../types'

interface Props {
  teams: Team[]
  onAdd: (match: Omit<Match, 'id'>) => void
}

export function ResultForm({ teams, onAdd }: Props) {
  const [homeId, setHomeId] = useState(teams[0]?.id ?? '')
  const [awayId, setAwayId] = useState(teams[1]?.id ?? '')
  const [homeGoals, setHomeGoals] = useState('0')
  const [awayGoals, setAwayGoals] = useState('0')
  const [error, setError] = useState<string | null>(null)

  function submit(event: React.FormEvent) {
    event.preventDefault()
    const home = Number(homeGoals)
    const away = Number(awayGoals)

    if (homeId === awayId) {
      setError('Pick two different teams.')
      return
    }
    if (!Number.isInteger(home) || !Number.isInteger(away) || home < 0 || away < 0) {
      setError('Goals must be whole numbers, zero or more.')
      return
    }

    setError(null)
    onAdd({
      homeId,
      awayId,
      homeGoals: home,
      awayGoals: away,
      playedOn: new Date().toISOString().slice(0, 10),
    })
  }

  return (
    <form className="result-form" onSubmit={submit}>
      <div className="row">
        <label>
          Home
          <select value={homeId} onChange={(event) => setHomeId(event.target.value)}>
            {teams.map((team) => (
              <option key={team.id} value={team.id}>
                {team.name}
              </option>
            ))}
          </select>
        </label>
        <label className="goals">
          Goals
          <input
            type="number"
            min="0"
            step="1"
            value={homeGoals}
            onChange={(event) => setHomeGoals(event.target.value)}
          />
        </label>
      </div>
      <div className="row">
        <label>
          Away
          <select value={awayId} onChange={(event) => setAwayId(event.target.value)}>
            {teams.map((team) => (
              <option key={team.id} value={team.id}>
                {team.name}
              </option>
            ))}
          </select>
        </label>
        <label className="goals">
          Goals
          <input
            type="number"
            min="0"
            step="1"
            value={awayGoals}
            onChange={(event) => setAwayGoals(event.target.value)}
          />
        </label>
      </div>
      {error ? <p className="error">{error}</p> : null}
      <button type="submit">Add result</button>
    </form>
  )
}
