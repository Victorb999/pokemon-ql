export interface TrainerTeam {
  label: string
  pokemonIds: number[]
}

export interface Trainer {
  id: string
  name: string
  title: string
  region: string
  // Pokémon Showdown trainer sprite name (pixel art), see play.pokemonshowdown.com/sprites/trainers/
  sprite: string
  teams: TrainerTeam[]
}

// Curated by hand: PokeAPI has no trainer data. Duplicate ids are intentional (e.g. Lance's Dragonites).
// Teams have at most 6 Pokémon; only the "all main Pokémon" lists go beyond that.
export const trainers: Trainer[] = [
  {
    id: "ash",
    name: "Ash Ketchum",
    title: "Anime protagonist",
    region: "Kanto",
    sprite: "ash-johto",
    teams: [
      { label: "Kanto (original journey)", pokemonIds: [25, 1, 6, 7, 17, 12] },
      { label: "Johto", pokemonIds: [25, 214, 155, 158, 152, 164] },
      { label: "Hoenn", pokemonIds: [25, 254, 341, 324, 277, 362] },
      { label: "Sinnoh", pokemonIds: [25, 392, 389, 398, 418, 443] },
      { label: "Unova", pokemonIds: [25, 501, 495, 499, 553, 521] },
      { label: "Kalos", pokemonIds: [25, 658, 663, 701, 706, 715] },
      { label: "Alola", pokemonIds: [25, 722, 745, 727, 809, 804] },
      { label: "World Champion (Journeys, Masters Eight)", pokemonIds: [25, 94, 448, 882, 865, 149] },
      {
        label: "Anime (all main Pokémon)",
        pokemonIds: [
          25, 12, 18, 1, 6, 7, 99, 57, 89, 128, 143, 131, // Kanto
          214, 153, 156, 158, 164, 232, // Johto
          277, 254, 341, 324, 362, // Hoenn
          398, 389, 392, 418, 472, 443, // Sinnoh
          521, 499, 501, 495, 542, 559, 536, 525, 553, // Unova
          658, 663, 701, 706, 715, // Kalos
          722, 745, 727, 804, 809, // Alola
          94, 149, 448, 865, 882, // Galar
        ],
      },
    ],
  },
  {
    id: "red",
    name: "Red",
    title: "Legendary trainer",
    region: "Kanto",
    sprite: "red-gen3",
    teams: [
      { label: "Gold / Silver / Crystal (Mt. Silver)", pokemonIds: [25, 196, 143, 3, 6, 9] },
      { label: "Sun / Moon (Battle Tree)", pokemonIds: [25, 131, 143, 3, 6, 9] },
    ],
  },
  {
    id: "blue",
    name: "Blue",
    title: "Rival & Champion",
    region: "Kanto",
    sprite: "blue-gen3",
    teams: [
      { label: "Red / Blue (Champion, with Blastoise)", pokemonIds: [18, 65, 112, 59, 103, 9] },
      { label: "Gold / Silver (Viridian Gym)", pokemonIds: [18, 65, 112, 130, 103, 59] },
    ],
  },
  {
    id: "misty",
    name: "Misty",
    title: "Cerulean Gym Leader",
    region: "Kanto",
    sprite: "misty-gen3",
    teams: [
      { label: "Red / Blue (Cerulean Gym)", pokemonIds: [120, 121] },
      { label: "Anime (Kanto journey)", pokemonIds: [120, 121, 118, 54, 116, 175] },
      { label: "Anime (all main Pokémon)", pokemonIds: [120, 121, 118, 54, 186, 222, 130, 370] },
    ],
  },
  {
    id: "brock",
    name: "Brock",
    title: "Pewter Gym Leader",
    region: "Kanto",
    sprite: "brock-gen3",
    teams: [
      { label: "Red / Blue (Pewter Gym)", pokemonIds: [74, 95] },
      { label: "Anime (Kanto journey)", pokemonIds: [95, 74, 41, 37] },
      { label: "Anime (all main Pokémon)", pokemonIds: [208, 74, 169, 205, 272, 259, 185, 453, 242, 764] },
    ],
  },
  {
    id: "lance",
    name: "Lance",
    title: "Dragon Master",
    region: "Johto",
    sprite: "lance-gen3",
    teams: [
      { label: "Red / Blue / Yellow (Elite Four)", pokemonIds: [130, 148, 148, 142, 149] },
      { label: "Gold / Silver (Champion)", pokemonIds: [130, 149, 6, 142, 149, 149] },
      { label: "HeartGold / SoulSilver (rematch)", pokemonIds: [130, 6, 373, 445, 334, 149] },
      { label: "Let's Go, Pikachu! / Eevee! (Elite Four)", pokemonIds: [117, 142, 130, 6, 149] },
      { label: "Black 2 / White 2 (Champions Tournament)", pokemonIds: [149, 230, 330, 373, 612, 635] },
    ],
  },
  {
    id: "steven",
    name: "Steven Stone",
    title: "Hoenn Champion",
    region: "Hoenn",
    sprite: "steven-gen3",
    teams: [
      { label: "Ruby / Sapphire (Champion)", pokemonIds: [227, 344, 306, 346, 348, 376] },
    ],
  },
  {
    id: "cynthia",
    name: "Cynthia",
    title: "Sinnoh Champion",
    region: "Sinnoh",
    sprite: "cynthia-gen4",
    teams: [
      { label: "Diamond / Pearl (Champion)", pokemonIds: [442, 407, 423, 448, 350, 445] },
    ],
  },
  {
    id: "leon",
    name: "Leon",
    title: "Galar Champion",
    region: "Galar",
    sprite: "leon-tower",
    // Sword / Shield Champion Cup: two Pokémon change with the player's starter.
    teams: [
      { label: "Sword / Shield (Champion, if you chose Grookey)", pokemonIds: [681, 887, 612, 537, 815, 6] },
      { label: "Sword / Shield (Champion, if you chose Scorbunny)", pokemonIds: [681, 887, 612, 866, 818, 6] },
      { label: "Sword / Shield (Champion, if you chose Sobble)", pokemonIds: [681, 887, 612, 464, 812, 6] },
    ],
  },
]

// Static sprite URL so the list page needs no API call.
export const spriteUrl = (id: number) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`

export const trainerSpriteUrl = (sprite: string) =>
  `https://play.pokemonshowdown.com/sprites/trainers/${sprite}.png`
