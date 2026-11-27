"use client"
import { useMemo, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { requestPokemon } from "@/src/services/requestPokemon"
import { MOVES_PER_POKEMON } from "@/src/store/team"
import { Modal } from "../Modal/Modal"
import { LabelTypes } from "../LabelType/LabelType"
import { LoadingPokemon } from "../LoadingPokemon/LoadingPokemon"

// requestPokemon returns `any`; this is the part of its moves shape used here.
interface PokemonMove {
  move_id: number
  move?: {
    name: string
    power?: number | null
    accuracy?: number | null
    type?: { name: string } | null
    movedamageclass?: { name: string } | null
  } | null
}

interface MovePickerProps {
  pokemonId: number
  pokemonName: string
  selected: number[]
  onSave: (moves: number[]) => void
  onClose: () => void
}

export const MovePicker = ({ pokemonId, pokemonName, selected, onSave, onClose }: MovePickerProps) => {
  const [chosen, setChosen] = useState(selected)
  const [search, setSearch] = useState("")

  // Same key as the Pokémon detail page, so the cache is shared.
  const { data, isLoading, error } = useQuery({
    queryKey: ["pokemon", String(pokemonId)],
    queryFn: () => requestPokemon(String(pokemonId)),
  })

  const moves = useMemo(() => {
    const q = search.trim().toLowerCase().replace(/\s+/g, "-")
    return ((data?.pokemonmoves ?? []) as PokemonMove[])
      .filter((m) => m.move && m.move.name.includes(q))
      .sort((a, b) => a.move!.name.localeCompare(b.move!.name))
  }, [data, search])

  const full = chosen.length >= MOVES_PER_POKEMON
  const toggle = (id: number) =>
    setChosen((c) => (c.includes(id) ? c.filter((m) => m !== id) : full ? c : [...c, id]))

  const name = pokemonName.replace(/-/g, " ")

  return (
    <Modal
      title={`Moves for ${name.charAt(0).toUpperCase()}${name.slice(1)}`}
      description={`Pick up to ${MOVES_PER_POKEMON}. Your moves decide which types this Pokémon can hit hard.`}
      onClose={onClose}
      footer={
        <>
          <button onClick={onClose} className="h-12 px-6 rounded-xl font-bold theme-text-muted hover:theme-text hover:bg-white/10 transition-colors">
            Cancel
          </button>
          <button
            onClick={() => onSave(chosen)}
            className="h-12 px-6 rounded-xl font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-lg active:scale-95 transition-all"
          >
            Save moves ({chosen.length}/{MOVES_PER_POKEMON})
          </button>
        </>
      }
    >
      <label htmlFor="move-search" className="sr-only">Search moves</label>
      <input
        id="move-search"
        autoFocus
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search moves"
        className="w-full h-12 px-5 rounded-2xl bg-white/10 border theme-border theme-text font-bold focus:outline-none focus:ring-2 focus:ring-yellow-500/60 mb-2"
      />
      <p className="text-sm theme-text-muted mb-4" aria-live="polite">
        {full ? `You've picked ${MOVES_PER_POKEMON} moves. Remove one to choose another.` : `${chosen.length} of ${MOVES_PER_POKEMON} picked`}
      </p>

      {isLoading ? (
        <LoadingPokemon load="pikachu" msg="Loading moves…" fullScreen={false} />
      ) : error ? (
        <p className="theme-text-muted text-center py-10">Couldn&apos;t load moves. Check your connection and try again.</p>
      ) : moves.length === 0 ? (
        <p className="theme-text-muted text-center py-10">No moves match “{search}”.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {moves.map(({ move_id, move }) => {
            const isOn = chosen.includes(move_id)
            return (
              <li key={move_id}>
                <button
                  onClick={() => toggle(move_id)}
                  disabled={!isOn && full}
                  aria-pressed={isOn}
                  className={`w-full grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_6rem_5rem_4rem_4rem] items-center gap-2 sm:gap-3 px-4 py-3 rounded-xl border text-left transition-all disabled:opacity-40
                    ${isOn ? "border-yellow-500 bg-yellow-500/15" : "theme-border bg-white/5 hover:bg-white/10"}`}
                >
                  <span className="capitalize font-bold theme-text">{move!.name.replace(/-/g, " ")}</span>
                  <span className="justify-self-end sm:justify-self-start"><LabelTypes name={move!.type?.name ?? ""} /></span>
                  <span className="hidden sm:block text-sm theme-text-muted capitalize">{move!.movedamageclass?.name}</span>
                  <span className="hidden sm:block text-sm theme-text-muted">{move!.power ? `${move!.power} pow` : "—"}</span>
                  <span className="hidden sm:block text-sm theme-text-muted">{move!.accuracy ? `${move!.accuracy}%` : "—"}</span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </Modal>
  )
}
