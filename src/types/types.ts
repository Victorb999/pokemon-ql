export interface PokemonList {
  name: string
  id: number
  pokemonsprites: {
    sprites: any
  }[]
  pokemontypes: {
    type: {
      id: number
      name: string
    }
  }[]
}

export interface GenerationList {
  id: number
  name: string
}

export interface TypeList {
  id: number
  name: string
}

export interface DataError {
  errors: Error[]
}

export interface Error {
  message: string
  extensions: Extensions
}

export interface Extensions {
  path: string
  code: string
}

export interface PokemonV2Pokemon {
  id: number
  name: string
  height: number
  base_experience: number
  pokemonabilities: PokemonV2Pokemonability[]
  pokemonmoves: PokemonV2Pokemonmfe[]
  pokemonspecy: PokemonV2Pokemonspecy
  pokemonsprites: PokemonV2Pokemonsprite3[]
  pokemonstats: PokemonV2Pokemonstat[]
  pokemontypes: PokemonV2Pokemontype[]
  order: number
}

export interface PokemonV2Pokemonability {
  id: number
  is_hidden: boolean
  ability_id: number
  ability: PokemonV2Ability
}

export interface PokemonV2Ability {
  name: string
  abilityflavortexts: {
    flavor_text: string
  }[]
}

export interface PokemonV2Pokemonmfe {
  move_id: number
  move: PokemonV2Move
}

export interface PokemonV2Move {
  accuracy?: number
  move_damage_class_id: number
  name: string
  power?: number
  pp?: number
  type: {
    id: number
    name: string
  }
  movedamageclass: {
    name: string
  }
  moveflavortexts: {
    flavor_text: string
  }[]
}

export interface PokemonV2Pokemonspecy {
  base_happiness: number
  capture_rate: number
  evolution_chain_id: number
  evolves_from_species_id: number
  is_baby: boolean
  is_legendary: boolean
  is_mythical: boolean
  name: string
  id: number
  pokemonspeciesflavortexts: PokemonV2Pokemonspeciesflavortext[]
  pokemonspeciesnames: PokemonV2Pokemonspeciesname[]
  pokemonevolutions: PokemonV2Pokemonevolution[]
  generation: PokemonV2Generation
  pokemonshape: PokemonV2Pokemonshape
  evolutionchain: PokemonV2Evolutionchain
  pokemons: PokemonV2Pokemon2[]
}

export interface PokemonV2Pokemonspeciesflavortext {
  flavor_text: string
  id: number
  language_id: number
}

export interface PokemonV2Pokemonspeciesname {
  genus: string
  name: string
  language_id: number
}

export interface PokemonV2Pokemonevolution {
  min_level: number
  id: number
  evolutiontrigger: PokemonV2Evolutiontrigger
}

export interface PokemonV2Evolutiontrigger {
  name: string
}

export interface PokemonV2Generation {
  name: string
  id: number
}

export interface PokemonV2Pokemonshape {
  name: string
}

export interface PokemonV2Evolutionchain {
  id: number
  pokemonspecies: PokemonV2Pokemonspecy2[]
}

export interface PokemonV2Pokemonspecy2 {
  id: number
  name: string
  is_baby: boolean
  is_legendary: boolean
  is_mythical: boolean
  pokemons: PokemonV2Pokemon[]
  evolutionchain: PokemonV2Evolutionchain2
}

export interface PokemonV2Evolutionchain2 {
  id: number
}

export interface PokemonV2Pokemon2 {
  pokemonforms: PokemonV2Pokemonform[]
}

export interface PokemonV2Pokemonform {
  form_name: string
  id: number
  name: string
  is_mega: boolean
  is_default: boolean
  is_battle_only: boolean
  pokemon_id: number
  pokemon: PokemonV2Pokemon3
}

export interface PokemonV2Pokemon3 {
  pokemonsprites: PokemonV2Pokemonsprite3[]
  pokemontypes: PokemonV2Pokemontype[]
}

export interface PokemonV2Pokemonsprite3 {
  sprites: any
}

export interface PokemonV2Pokemontype {
  id: number
  type: {
    name: string
    id?: number
  }
}

export interface PokemonV2Pokemonstat {
  base_stat: number
  id: number
  stat: {
    name: string
    id: number
  }
}
