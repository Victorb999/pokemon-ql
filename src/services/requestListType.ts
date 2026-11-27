import { GraphQLClient } from "graphql-request"
import { graphql } from "../gql"

const client = new GraphQLClient("https://graphql.pokeapi.co/v1beta2")

const listPokemonPerTypeQuery = graphql(`
  query listPokemonPerTypeQuery {
    # Only types that have Pokémon: drops API-only types (stellar, unknown, shadow).
    type(where: { pokemontypes: {} }, order_by: { id: asc }) {
      id
      name
    }
  }
`)

export const requestListType = async () => {
  const result = await client.request(listPokemonPerTypeQuery)
  return result
}
