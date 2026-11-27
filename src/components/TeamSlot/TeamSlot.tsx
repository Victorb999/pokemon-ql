"use client"
import Image from "next/image"
import Link from "next/link"
import { PokemonList } from "@/src/types/types"
import { MOVES_PER_POKEMON } from "@/src/store/team"
import { LabelTypes } from "../LabelType/LabelType"
import { CloseIcon } from "../Modal/Modal"

export interface MoveInfo {
  id: number
  name: string
  type?: { name: string } | null
}

interface TeamSlotProps {
  pokemon?: PokemonList
  moves: MoveInfo[]
  readOnly: boolean
  onEditMoves: () => void
  onRemove: () => void
}

export const TeamSlot = ({ pokemon, moves, readOnly, onEditMoves, onRemove }: TeamSlotProps) => {
  if (!pokemon) {
    return <div className="h-[320px] rounded-3xl theme-bg-elevated border theme-border animate-pulse" />
  }

  const sprites = pokemon.pokemonsprites[0]?.sprites
  const art = sprites?.other?.["official-artwork"]?.front_default || sprites?.front_default
  const name = pokemon.name.replace(/-/g, " ")

  return (
    <article
      className={`relative flex flex-col rounded-3xl overflow-hidden border-2 border-white/10 shadow-lg pattern-negative
        type-${pokemon.pokemontypes[0]?.type.name ?? "normal"}`}
    >
      {!readOnly && (
        <button
          onClick={onRemove}
          aria-label={`Remove ${name} from team`}
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center transition-colors"
        >
          <CloseIcon />
        </button>
      )}

      <div className="flex items-center gap-3 p-4 pb-2">
        {art && <Image src={art} alt="" width={96} height={96} className="drop-shadow-lg shrink-0" />}
        <div className="min-w-0">
          <span className="text-xs font-bold text-stone-100/80">#{pokemon.id}</span>
          <Link href={`/pokemon/${pokemon.id}`} className="block text-2xl font-black capitalize text-stone-100 truncate hover:underline">
            {name}
          </Link>
          <div className="flex gap-1 flex-wrap mt-1">
            {pokemon.pokemontypes.map((t) => (
              <LabelTypes key={t.type.id} name={t.type.name} />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-auto m-3 p-3 rounded-2xl bg-black/30 backdrop-blur-sm">
        <ul className="grid grid-cols-2 gap-1.5 mb-3">
          {Array.from({ length: MOVES_PER_POKEMON }, (_, i) => moves[i]).map((m, i) => (
            <li
              key={m?.id ?? `empty-${i}`}
              className={`h-8 px-2 rounded-lg text-xs font-bold capitalize truncate flex items-center
                ${m ? `type-${m.type?.name ?? "normal"} text-stone-100` : "border border-dashed border-white/25 text-white/50"}`}
            >
              {m ? m.name.replace(/-/g, " ") : "No move"}
            </li>
          ))}
        </ul>
        {!readOnly && (
          <button
            onClick={onEditMoves}
            className="w-full h-10 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold transition-colors"
          >
            {moves.length ? "Edit moves" : "Choose moves"}
          </button>
        )}
      </div>
    </article>
  )
}
