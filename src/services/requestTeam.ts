import { GraphQLClient } from "graphql-request"
import { graphql } from "../gql"

const client = new GraphQLClient("https://graphql.pokeapi.co/v1beta2")

const searchPokemonQuery = graphql(`
  query searchPokemonQuery($where: pokemon_bool_exp!) {
    pokemon(where: $where, order_by: { id: asc }, limit: 60) {
      id
      name
      pokemontypes {
        type {
          id
          name
        }
      }
      pokemonsprites {
        sprites
      }
    }
  }
`)

const typeChartQuery = graphql(`
  query typeChartQuery {
    typeefficacy(where: { damage_type_id: { _lte: 18 }, target_type_id: { _lte: 18 } }) {
      damage_type_id
      target_type_id
      damage_factor
    }
  }
`)

const movesByIdsQuery = graphql(`
  query movesByIdsQuery($ids: [Int!]!) {
    move(where: { id: { _in: $ids } }) {
      id
      name
      power
      type {
        id
        name
      }
    }
  }
`)

// Accepts a name fragment or a Pokédex number; only default forms (no megas, regional variants, etc.).
export const SEARCH_LIMIT = 60

export const requestSearchPokemon = async (query: string, typeId = "", generationId = "") => {
  const q = query.trim().toLowerCase()
  const byNumber = /^\d+$/.test(q)
  return client.request(searchPokemonQuery, {
    where: {
      is_default: { _eq: true },
      ...(byNumber ? { id: { _eq: Number(q) } } : q ? { name: { _ilike: `%${q}%` } } : {}),
      ...(typeId ? { pokemontypes: { type_id: { _eq: Number(typeId) } } } : {}),
      ...(generationId ? { pokemonspecy: { generation_id: { _eq: Number(generationId) } } } : {}),
    },
  })
}

export const requestTypeChart = async () => client.request(typeChartQuery)

export const requestMovesByIds = async (ids: number[]) =>
  client.request(movesByIdsQuery, { ids })
