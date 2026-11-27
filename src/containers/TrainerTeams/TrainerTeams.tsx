"use client"
import { useQuery } from "@tanstack/react-query"
import { requestPokemonListByIds } from "@/src/services/requestListPokemon"
import { TrainerTeam } from "@/src/data/trainers"
import { PokemonList } from "@/src/types/types"
import { ListPokemon } from "../ListPokemon/ListPokemon"
import { LoadingPokemon } from "@/src/components/LoadingPokemon/LoadingPokemon"

interface TrainerTeamsProps {
  teams: TrainerTeam[]
}

export const TrainerTeams = ({ teams }: TrainerTeamsProps) => {
  const ids = teams.flatMap((team) => team.pokemonIds)

  // One request for every team of this trainer.
  const { data, error, isLoading } = useQuery({
    queryKey: ["trainerTeams", ids],
    queryFn: () => requestPokemonListByIds(ids),
    refetchOnWindowFocus: false,
  })

  if (isLoading) return <LoadingPokemon load="pikachu" fullScreen={false} />
  if (error || !data) {
    const errorMessage = (error as Error)?.message || "An unknown error occurred"
    return <LoadingPokemon load="gastly" msg={errorMessage} fullScreen={false} />
  }

  const byId = new Map(data.pokemon.map((p) => [p.id, p as PokemonList]))

  return (
    <>
      {teams.map((team) => (
        <section key={team.label} className="flex flex-col gap-4">
          <h2 className="text-2xl font-black theme-text">{team.label}</h2>
          <ListPokemon
            data={{
              pokemon: team.pokemonIds
                .map((id) => byId.get(id))
                .filter((p): p is PokemonList => p !== undefined),
            }}
          />
        </section>
      ))}
    </>
  )
}
