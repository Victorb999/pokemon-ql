import { GraphQLClient } from "graphql-request"
import { graphql } from "../gql"

const client = new GraphQLClient("https://graphql.pokeapi.co/v1beta2")

const pokemonQuery = graphql(`
  query getPokemonQuery($id: Int!) {
    pokemon(where: { id: { _eq: $id } }) {
      id
      name
      height
      base_experience
      pokemonabilities {
        id
        is_hidden
        ability_id
        ability {
          name
          abilityflavortexts(where: { language_id: { _eq: 9 } }, limit: 1) {
            flavor_text
          }
        }
      }
      pokemonmoves(distinct_on: move_id) {
        move_id
        move {
          accuracy
          move_damage_class_id
          name
          power
          pp
          type {
            id
            name
          }
          movedamageclass {
            name
          }
          moveflavortexts(where: { language_id: { _eq: 9 } }, limit: 1) {
            flavor_text
          }
        }
      }
      pokemonspecy {
        base_happiness
        capture_rate
        evolution_chain_id
        evolves_from_species_id
        is_baby
        is_legendary
        is_mythical
        name
        id
        pokemonspeciesflavortexts(
          limit: 1
          where: { language_id: { _eq: 9 } }
        ) {
          flavor_text
          id
          language_id
        }
        pokemonspeciesnames(where: { language_id: { _eq: 9 } }) {
          genus
          name
          language_id
        }
        pokemonevolutions {
          min_level
          id
          evolutiontrigger {
            name
          }
        }
        generation {
          name
          id
        }
        pokemonshape {
          name
        }
        evolutionchain {
          id
          pokemonspecies {
            id
            name
            is_baby
            is_legendary
            is_mythical
            pokemons {
              pokemonsprites {
                sprites
              }
              pokemontypes {
                type {
                  id
                  name
                }
              }
            }
            evolutionchain {
              id
            }
          }
        }
        pokemons {
          pokemonforms {
            form_name
            id
            name
            is_mega
            is_default
            is_battle_only
            pokemon_id
            pokemon {
              pokemonsprites {
                sprites
              }
              pokemontypes {
                type {
                  id
                  name
                }
              }
            }
          }
        }
      }
      pokemonsprites {
        sprites
      }
      pokemonstats {
        id
        stat {
          name
          id
        }
      }
      pokemontypes {
        id
        type {
          id
          name
        }
      }
      pokemonstats {
        base_stat
        id
        stat {
          name
          id
        }
      }
      order
    }
  }
`)

export const requestPokemon = async (id: string) => {
  const parsedId = parseInt(id, 10)
  if (isNaN(parsedId)) {
    throw new Error("Invalid id provided")
  }

  const result = await client.request(pokemonQuery, { id: parsedId })

  if (result.pokemon.length === 0) {
    throw new Error("Ops, something went wrong. Try again later.")
  }
  return result.pokemon[0] as any
}
