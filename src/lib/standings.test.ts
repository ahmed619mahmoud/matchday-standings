import { describe, expect, it } from 'vitest'
import { computeStandings, formGuide } from './standings'
import type { Match, Team } from '../types'

const teams: Team[] = [
  { id: 'a', name: 'Alpha', short: 'ALP' },
  { id: 'b', name: 'Bravo', short: 'BRV' },
  { id: 'c', name: 'Charlie', short: 'CHR' },
]

function match(id: string, homeId: string, awayId: string, homeGoals: number, awayGoals: number, playedOn = '2026-11-01'): Match {
  return { id, homeId, awayId, homeGoals, awayGoals, playedOn }
}

describe('computeStandings', () => {
  it('awards three points for a win and one for a draw', () => {
    const table = computeStandings(teams, [match('1', 'a', 'b', 2, 0), match('2', 'b', 'c', 1, 1)])
    const byId = new Map(table.map((row) => [row.teamId, row]))
    expect(byId.get('a')?.points).toBe(3)
    expect(byId.get('b')?.points).toBe(1)
    expect(byId.get('c')?.points).toBe(1)
  })

  it('counts goals from both sides', () => {
    const table = computeStandings(teams, [match('1', 'a', 'b', 3, 2)])
    const byId = new Map(table.map((row) => [row.teamId, row]))
    expect(byId.get('a')?.goalsFor).toBe(3)
    expect(byId.get('a')?.goalsAgainst).toBe(2)
    expect(byId.get('b')?.goalsFor).toBe(2)
    expect(byId.get('b')?.goalDiff).toBe(-1)
  })

  it('sorts by points, then goal difference, then goals scored', () => {
    const table = computeStandings(teams, [
      match('1', 'a', 'c', 1, 0),
      match('2', 'b', 'c', 4, 0),
    ])
    expect(table.map((row) => row.teamId)).toEqual(['b', 'a', 'c'])
  })

  it('ignores matches that reference an unknown team', () => {
    const table = computeStandings(teams, [match('1', 'a', 'ghost', 5, 0)])
    expect(table.every((row) => row.played === 0)).toBe(true)
  })
})

describe('formGuide', () => {
  it('returns the most recent results first', () => {
    const matches = [
      match('1', 'a', 'b', 1, 0, '2026-11-01'),
      match('2', 'a', 'c', 0, 2, '2026-11-08'),
      match('3', 'b', 'a', 1, 1, '2026-11-15'),
    ]
    expect(formGuide(matches, 'a')).toEqual(['D', 'L', 'W'])
  })
})
