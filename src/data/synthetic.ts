import type { Match, Team } from '../types'

/**
 * All data in this file is synthetic. The teams are invented for the demo and
 * the results are made up; nothing here comes from a real league or client.
 */
export const teams: Team[] = [
  { id: 'nile', name: 'Nile Rovers', short: 'NIL' },
  { id: 'giza', name: 'Giza Falcons', short: 'GIZ' },
  { id: 'maadi', name: 'Maadi United', short: 'MAA' },
  { id: 'helwan', name: 'Helwan Athletic', short: 'HEL' },
  { id: 'october', name: 'October City FC', short: 'OCT' },
  { id: 'zayed', name: 'Zayed Sporting', short: 'ZAY' },
]

export const initialMatches: Match[] = [
  { id: 'm1', homeId: 'nile', awayId: 'giza', homeGoals: 2, awayGoals: 1, playedOn: '2026-11-06' },
  { id: 'm2', homeId: 'maadi', awayId: 'helwan', homeGoals: 0, awayGoals: 0, playedOn: '2026-11-06' },
  { id: 'm3', homeId: 'october', awayId: 'zayed', homeGoals: 3, awayGoals: 2, playedOn: '2026-11-07' },
  { id: 'm4', homeId: 'giza', awayId: 'maadi', homeGoals: 1, awayGoals: 2, playedOn: '2026-11-13' },
  { id: 'm5', homeId: 'helwan', awayId: 'nile', homeGoals: 1, awayGoals: 3, playedOn: '2026-11-13' },
  { id: 'm6', homeId: 'zayed', awayId: 'giza', homeGoals: 0, awayGoals: 1, playedOn: '2026-11-14' },
  { id: 'm7', homeId: 'nile', awayId: 'maadi', homeGoals: 1, awayGoals: 1, playedOn: '2026-11-20' },
  { id: 'm8', homeId: 'helwan', awayId: 'october', homeGoals: 2, awayGoals: 2, playedOn: '2026-11-21' },
  { id: 'm9', homeId: 'zayed', awayId: 'maadi', homeGoals: 4, awayGoals: 1, playedOn: '2026-11-27' },
  { id: 'm10', homeId: 'giza', awayId: 'october', homeGoals: 0, awayGoals: 1, playedOn: '2026-11-28' },
  { id: 'm11', homeId: 'nile', awayId: 'zayed', homeGoals: 2, awayGoals: 2, playedOn: '2026-12-04' },
  { id: 'm12', homeId: 'october', awayId: 'maadi', homeGoals: 1, awayGoals: 0, playedOn: '2026-12-05' },
]
