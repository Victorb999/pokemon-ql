import { atomWithStorage } from "jotai/utils"

export const TEAM_SIZE = 6
export const MOVES_PER_POKEMON = 4

export interface TeamMember {
  id: number
  moves: number[]
}

export interface Team {
  name: string
  members: TeamMember[]
}

export const emptyTeam: Team = { name: "", members: [] }

// Saved in localStorage, so the team lives only in this browser.
export const teamAtom = atomWithStorage<Team>("pokeagenda-team", emptyTeam)

// Share format: ?t=25.85.98_6.53 (Pokémon id, then move ids, members split by "_") &n=Team%20name
export const encodeTeam = (team: Team) => {
  const params = new URLSearchParams()
  params.set("t", team.members.map((m) => [m.id, ...m.moves].join(".")).join("_"))
  if (team.name) params.set("n", team.name)
  return params.toString()
}

export const decodeTeam = (t: string | null, n: string | null): Team | null => {
  if (!t) return null
  const members = t
    .split("_")
    .map((part) => part.split(".").map(Number))
    .filter(([id]) => Number.isInteger(id) && id > 0)
    .slice(0, TEAM_SIZE)
    .map(([id, ...moves]) => ({
      id,
      moves: moves.filter((m) => Number.isInteger(m) && m > 0).slice(0, MOVES_PER_POKEMON),
    }))
  return members.length ? { name: (n ?? "").slice(0, 40), members } : null
}
