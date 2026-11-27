"use client"
import Image from "next/image"
import { useDeferredValue, useState } from "react"
import { useQuery, keepPreviousData } from "@tanstack/react-query"
import { requestSearchPokemon, SEARCH_LIMIT } from "@/src/services/requestTeam"
import { requestListType } from "@/src/services/requestListType"
import { requestListGeneration } from "@/src/services/requestListGeneration"
import { Modal } from "../Modal/Modal"
import { LabelTypes } from "../LabelType/LabelType"

interface PokemonPickerProps {
  takenIds: number[]
  onPick: (id: number) => void
  onClose: () => void
}

export const PokemonPicker = ({ takenIds, onPick, onClose }: PokemonPickerProps) => {
  const [search, setSearch] = useState("")
  const [typeId, setTypeId] = useState("")
  const [generationId, setGenerationId] = useState("")
  const query = useDeferredValue(search.trim())

  const { data, isFetching, error } = useQuery({
    queryKey: ["searchPokemon", query, typeId, generationId],
    queryFn: () => requestSearchPokemon(query, typeId, generationId),
    placeholderData: keepPreviousData,
    refetchOnWindowFocus: false,
  })
  // Same keys as SelectType / SelectGeneration, so these lists come from cache.
  const { data: typeData } = useQuery({ queryKey: ["TypeList"], queryFn: requestListType })
  const { data: generationData } = useQuery({ queryKey: ["generationList"], queryFn: requestListGeneration })

  const results = data?.pokemon ?? []
  const filtered = query || typeId || generationId
  const selectClass =
    "h-12 px-4 rounded-2xl bg-white/10 border theme-border theme-text font-bold capitalize focus:outline-none focus:ring-2 focus:ring-yellow-500/60 [&>option]:bg-stone-800"

  return (
    <Modal title="Choose a Pokémon" description="Search by name or Pokédex number." onClose={onClose}>
      <label htmlFor="pokemon-search" className="sr-only">Search Pokémon</label>
      <input
        id="pokemon-search"
        autoFocus
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Pikachu, 25…"
        className="w-full h-14 px-5 rounded-2xl bg-white/10 border theme-border theme-text font-bold text-lg focus:outline-none focus:ring-2 focus:ring-yellow-500/60 mb-3"
      />
      <div className="grid grid-cols-2 gap-3 mb-5">
        <label className="flex flex-col gap-1 text-xs font-bold theme-text-muted uppercase">
          Type
          <select value={typeId} onChange={(e) => setTypeId(e.target.value)} className={selectClass}>
            <option value="">All types</option>
            {typeData?.type.map((t) => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs font-bold theme-text-muted uppercase">
          Generation
          <select value={generationId} onChange={(e) => setGenerationId(e.target.value)} className={selectClass}>
            <option value="">All generations</option>
            {generationData?.generation.map((g) => (
              <option key={g.id} value={g.id}>Generation {g.name.split("-")[1]?.toUpperCase()}</option>
            ))}
          </select>
        </label>
      </div>

      {error ? (
        <p className="theme-text-muted text-center py-10">
          Couldn&apos;t load Pokémon. Check your connection and try again.
        </p>
      ) : results.length === 0 && !isFetching ? (
        <p className="theme-text-muted text-center py-10">
          {query ? `No Pokémon match “${query}” with these filters.` : "No Pokémon match these filters."} Try another
          type or generation.
        </p>
      ) : (
        <>
        {results.length === SEARCH_LIMIT && (
          <p className="text-sm theme-text-muted mb-3">
            Showing the first {SEARCH_LIMIT}.{filtered ? " Narrow the filters to find more." : " Search or filter to find more."}
          </p>
        )}
        <ul className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 transition-opacity ${isFetching ? "opacity-60" : ""}`}>
          {results.map((p) => {
            const taken = takenIds.includes(p.id)
            const sprite = p.pokemonsprites[0]?.sprites?.front_default
            return (
              <li key={p.id}>
                <button
                  onClick={() => onPick(p.id)}
                  disabled={taken}
                  className="w-full h-full flex flex-col items-center gap-1 p-3 rounded-2xl border theme-border bg-white/5 hover:bg-white/10 hover:border-yellow-500/40 active:scale-95 transition-all disabled:opacity-40 disabled:pointer-events-none"
                >
                  <span className="text-xs theme-text-muted font-bold">#{p.id}</span>
                  {sprite ? (
                    <Image src={sprite} alt="" width={72} height={72} />
                  ) : (
                    <span className="w-[72px] h-[72px]" />
                  )}
                  <span className="capitalize font-bold theme-text text-center leading-tight">{p.name.replace(/-/g, " ")}</span>
                  <span className="flex gap-1 flex-wrap justify-center">
                    {p.pokemontypes.map((t) => (
                      <LabelTypes key={t.type?.id} name={t.type?.name ?? ""} />
                    ))}
                  </span>
                  {taken && <span className="text-xs text-yellow-500 font-bold">Already on your team</span>}
                </button>
              </li>
            )
          })}
        </ul>
        </>
      )}
    </Modal>
  )
}
