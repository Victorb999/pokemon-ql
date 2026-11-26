import { PokemonV2Evolutionchain } from "@/src/types/types"
import { LabelTypes } from "../../components/LabelType/LabelType"
import Image from "next/image"
import Link from "next/link"

interface PokemonFormsEvolutionsProps {
  evolutions: PokemonV2Evolutionchain
}

export const PokemonFormsEvolutions = ({
  evolutions,
}: PokemonFormsEvolutionsProps) => {
  return (
    <div
      className={`flex flex-col 
        justify-center items-center
        p-4 gap-2 w-[90%] `}
    >
      <h2 className="text-2xl font-bold">Evolutions</h2>
      <div className="flex gap-2 flex-wrap justify-center items-center">
        {evolutions.pokemonspecies.map((forms, index) => {
          //return <span key={forms.id}>{JSON.stringify(forms)}</span>
          const formObj = forms.pokemons[0]
          return (
            <div
              key={formObj.id + index}
              className={`flex flex-col items-center 
              type-${formObj.pokemontypes[0].type.name}
                border-2 border-yellow-700 p-4 w-[200px] gap-2 overflow-hidden
                hover:border-amber-200 hover:shadow-lg pattern-negative`}
            >
              <Link href={`/pokemon/${forms.id}`} className="flex flex-col items-center gap-2">
                <span className="text-stone-200 font-bold">#{forms.id}</span>
                {formObj.pokemonsprites[0].sprites.front_default && (
                  <Image
                    src={
                      formObj.pokemonsprites[0].sprites.front_default
                    }
                    alt={forms.name}
                    width={96}
                    height={96}
                  />
                )}

                <h3 className="text-stone-100 font-bold capitalize">{forms.name}</h3>
              </Link>

              <div className="flex gap-2">
                {formObj.pokemontypes.map((type, index) => {
                  return (
                    <LabelTypes
                      key={type.id + index}
                      name={type.type.name}
                      id={type.type.id}
                    />
                  )
                })}
              </div>
            </div>
          )
        })}
        {/* <pre>{JSON.stringify(forms, null, 2)}</pre> */}
      </div>
    </div>
  )
}
