import { useMemo, useState } from 'react'
import { MatchList } from './components/MatchList'
import { ResultForm } from './components/ResultForm'
import { StandingsTable } from './components/StandingsTable'
import { initialMatches, teams } from './data/synthetic'
import { computeStandings } from './lib/standings'
import type { Match } from './types'

export default function App() {
  const [matches, setMatches] = useState<Match[]>(initialMatches)
  const [selectedTeamId, setSelectedTeamId] = useState<string | null>(null)

  const table = useMemo(() => computeStandings(teams, matches), [matches])
  const selectedTeam = teams.find((team) => team.id === selectedTeamId) ?? null

  function addMatch(match: Omit<Match, 'id'>) {
    setMatches((current) => [...current, { ...match, id: `m${current.length + 1}` }])
  }

  return (
    <div className="page">
      <header className="masthead">
        <div>
          <p className="eyebrow">Demo project</p>
          <h1>Matchday</h1>
          <p className="tagline">
            League standings built from match results: points, goal difference, goals scored and a form guide.
          </p>
        </div>
        <div className="masthead-meta">
          <span className="dot" /> React + TypeScript
          <span className="dot" /> No backend
        </div>
      </header>

      <div className="notice">
        Every team and result here is made up for the demo. Add a result below and the table recalculates.
      </div>

      <main className="layout">
        <section className="card">
          <div className="card-head">
            <h2>Table</h2>
            {selectedTeam ? (
              <button className="link" onClick={() => setSelectedTeamId(null)}>
                Clear filter: {selectedTeam.name}
              </button>
            ) : (
              <span className="muted">Click a team to filter its results</span>
            )}
          </div>
          <StandingsTable rows={table} selectedTeamId={selectedTeamId} onSelectTeam={(id) => setSelectedTeamId(id)} />
        </section>

        <aside className="sidebar">
          <section className="card">
            <div className="card-head">
              <h2>Add a result</h2>
            </div>
            <ResultForm teams={teams} onAdd={addMatch} />
            <button className="link reset" onClick={() => setMatches(initialMatches)}>
              Reset demo data
            </button>
          </section>

          <section className="card">
            <div className="card-head">
              <h2>Latest results</h2>
              <span className="muted">{matches.length} played</span>
            </div>
            <MatchList matches={matches} teams={teams} selectedTeamId={selectedTeamId} />
          </section>
        </aside>
      </main>

      <footer className="foot">
        Demo project by Ahmed Mahmoud. Synthetic data only, no client work, no real league.
      </footer>
    </div>
  )
}
