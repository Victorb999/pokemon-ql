import Image from "next/image"
import { PokemonList } from "../../types/types"
import Hexagon from "../../public/pattern/hexagon7.svg"
import Link from "next/link"
import { LabelTypes } from "../../components/LabelType/LabelType"

interface ListPokemonProps {
  data: { pokemon: PokemonList[] }
}

export const ListPokemon = ({ data }: ListPokemonProps) => {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {data.pokemon.map((pokemon: PokemonList, index) => (
        <div
          key={`${pokemon.id}-${index}`}
          className={`flex flex-col items-center
            type-${pokemon.pokemontypes?.[0]?.type.name || 'normal'}
            border-2 border-yellow-700 p-4 w-[128px] gap-2
            hover:opacity-80
          hover:border-amber-200 hover:shadow-lg pattern-negative`}
        >
          <Link href={`/pokemon/${pokemon.id}`} as={`/pokemon/${pokemon.id}`} className="flex flex-col items-center">
            <h1 className="text-md font-bold capitalize text-stone-100">{pokemon.name}</h1>
            <h2 className="text-stone-200 font-bold text-xs"># {pokemon.id}</h2>

            {pokemon.pokemonsprites[0].sprites.front_default && (
              <Image
                src={pokemon.pokemonsprites[0].sprites.front_default}
                alt={pokemon.name}
                width={96}
                height={96}
              />
            )}
          </Link>

          <div>
            {pokemon.pokemontypes.map((type) => (
              <LabelTypes
                name={type.type.name}
                id={type.type.id}
                key={type.type.id}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
