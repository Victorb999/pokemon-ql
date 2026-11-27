import { GraphQLClient } from "graphql-request"
import { graphql } from "../gql"

const client = new GraphQLClient("https://graphql.pokeapi.co/v1beta2")

const listPokemonPerGenerationQuery = graphql(`
  query pokemonListPerGenerationQuery($id: Int!) {
    pokemon(
      where: { pokemonspecy: { generation_id: { _eq: $id } } }
      order_by: { id: asc }
    ) {
      id
      name
      order
      pokemon_species_id
      is_default
      pokemontypes {
        type {
          name
          id
        }
      }
      pokemonsprites {
        sprites
      }
      pokemonspecy {
        generation_id
      }
    }
  }
`)

const listPokemonPerTypeQuery = graphql(`
  query pokemonListPerTypeQuery($id: Int!) {
    pokemon(
      where: { pokemontypes: { type_id: { _eq: $id } } }
      order_by: { id: asc }
    ) {
      id
      name
      order
      pokemon_species_id
      is_default
      pokemontypes {
        type {
          name
          id
        }
      }
      pokemonsprites {
        sprites
      }
      pokemonspecy {
        generation_id
      }
    }
    typeefficacy(
      where: {
        type: { id: { _eq: $id } }
        _not: { damage_factor: { _eq: 100 } }
      }
    ) {
      damage_factor
      target_type_id
      TypeByTargetTypeId {
        name
      }
    }
  }
`)

export const requestPokemonListPerGeneration = async (id: string) => {
  const parsedId = parseInt(id, 10)
  if (isNaN(parsedId)) {
    throw new Error("Invalid id provided")
  }
  const result = await client.request(listPokemonPerGenerationQuery, {
    id: parsedId,
  })

  if (result.pokemon.length === 0) {
    throw new Error("Ops, something went wrong. Try again later.")
  }
  return result
}

export const requestPokemonListPerType = async (id: string) => {
  const parsedId = parseInt(id, 10)
  if (isNaN(parsedId)) {
    throw new Error("Invalid id provided")
  }

  const result = await client.request(listPokemonPerTypeQuery, {
    id: parsedId,
  })

  if (result.pokemon.length === 0) {
    throw new Error("Ops, something went wrong. Try again later.")
  }
  return result
}

const listPokemonByIdsQuery = graphql(`
  query pokemonListByIdsQuery($ids: [Int!]!) {
    pokemon(where: { id: { _in: $ids } }) {
      id
      name
      pokemontypes {
        type {
          name
          id
        }
      }
      pokemonsprites {
        sprites
      }
    }
  }
`)

export const requestPokemonListByIds = async (ids: number[]) => {
  const result = await client.request(listPokemonByIdsQuery, {
    ids: Array.from(new Set(ids)),
  })
  return result
}
