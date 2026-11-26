import { GraphQLClient } from "graphql-request"
import { graphql } from "../gql"

const client = new GraphQLClient("https://graphql.pokeapi.co/v1beta2")

const listPokemonPerGenerationQuery = graphql(`
  query listPokemonPerGenerationQuery {
    generation {
      id
      name
    }
  }
`)

export const requestListGeneration = async () => {
  const result = await client.request(listPokemonPerGenerationQuery)
  return result
}
