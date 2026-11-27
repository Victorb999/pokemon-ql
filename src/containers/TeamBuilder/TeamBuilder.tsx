"use client"
import { useEffect, useMemo, useState } from "react"
import { useAtom } from "jotai"
import { useQuery, keepPreviousData } from "@tanstack/react-query"
import { useRouter, useSearchParams } from "next/navigation"
import { teamAtom, decodeTeam, encodeTeam, Team, TEAM_SIZE } from "@/src/store/team"
import { requestPokemonListByIds } from "@/src/services/requestListPokemon"
import { requestMovesByIds, requestTypeChart } from "@/src/services/requestTeam"
import { requestListType } from "@/src/services/requestListType"
import { analyzeCoverage, analyzeDefense } from "@/src/lib/typeAnalysis"
import { PokemonList } from "@/src/types/types"
import { TeamSlot } from "@/src/components/TeamSlot/TeamSlot"
import { TeamAnalysis } from "@/src/components/TeamAnalysis/TeamAnalysis"
import { PokemonPicker } from "@/src/components/PokemonPicker/PokemonPicker"
import { MovePicker } from "@/src/components/MovePicker/MovePicker"
import { Modal } from "@/src/components/Modal/Modal"

export const TeamBuilder = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [savedTeam, setTeam] = useAtom(teamAtom)

  const shared = useMemo(() => decodeTeam(searchParams.get("t"), searchParams.get("n")), [searchParams])
  const readOnly = shared !== null
  const team: Team = shared ?? savedTeam

  const [picking, setPicking] = useState(false)
  const [editingMoves, setEditingMoves] = useState<number | null>(null)
  const [confirmClear, setConfirmClear] = useState(false)
  const [toast, setToast] = useState("")
  const [manualLink, setManualLink] = useState("")

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(""), 2500)
    return () => clearTimeout(timer)
  }, [toast])

  const ids = team.members.map((m) => m.id)
  const moveIds = Array.from(new Set(team.members.flatMap((m) => m.moves)))

  const { data: pokemonData } = useQuery({
    queryKey: ["trainerTeams", ids],
    queryFn: () => requestPokemonListByIds(ids),
    enabled: ids.length > 0,
    placeholderData: keepPreviousData,
  })
  const { data: movesData } = useQuery({
    queryKey: ["teamMoves", moveIds],
    queryFn: () => requestMovesByIds(moveIds),
    enabled: moveIds.length > 0,
    placeholderData: keepPreviousData,
  })
  const { data: chartData } = useQuery({ queryKey: ["typeChart"], queryFn: requestTypeChart, staleTime: Infinity })
  const { data: typeData } = useQuery({ queryKey: ["TypeList"], queryFn: requestListType })

  const pokemonById = new Map((pokemonData?.pokemon ?? []).map((p) => [p.id, p as PokemonList]))
  const moveById = new Map((movesData?.move ?? []).map((m) => [m.id, m]))
  const types = typeData?.type ?? []
  const typeIds = types.map((t) => t.id)
  const efficacy = chartData?.typeefficacy ?? []

  const memberTypes = team.members
    .map((m) => pokemonById.get(m.id)?.pokemontypes.map((t) => t.type.id))
    .filter((t): t is number[] => !!t)
  const damagingMoveTypes = team.members
    .flatMap((m) => m.moves.map((id) => moveById.get(id)))
    .filter((m) => m?.power && m.type)
    .map((m) => m!.type!.id)

  const defense = analyzeDefense(efficacy, typeIds, memberTypes)
  const coverage = analyzeCoverage(efficacy, typeIds, damagingMoveTypes)

  const update = (next: Partial<Team>) => setTeam({ ...savedTeam, ...next })

  const addMember = (id: number) => {
    update({ members: [...savedTeam.members, { id, moves: [] }] })
    setPicking(false)
  }
  const removeMember = (index: number) => update({ members: savedTeam.members.filter((_, i) => i !== index) })
  const saveMoves = (index: number, moves: number[]) => {
    update({ members: savedTeam.members.map((m, i) => (i === index ? { ...m, moves } : m)) })
    setEditingMoves(null)
  }

  const copyShareLink = async () => {
    const url = `${window.location.origin}/team?${encodeTeam(team)}`
    try {
      await navigator.clipboard.writeText(url)
      setToast("Link copied. Anyone with it can see this team.")
    } catch {
      // Clipboard blocked (permissions, insecure context): show the link to copy by hand.
      setManualLink(url)
    }
  }

  const saveShared = () => {
    if (!shared) return
    setTeam(shared)
    router.replace("/team")
    setToast("Saved as your team.")
  }

  const full = team.members.length >= TEAM_SIZE
  const editing = editingMoves !== null ? team.members[editingMoves] : null

  return (
    <div className="max-w-6xl w-full mx-auto my-8 sm:my-12 px-4 pb-32 md:pb-20 flex flex-col gap-8">
      {readOnly && (
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between p-4 rounded-2xl bg-blue-500/15 border border-blue-500/30">
          <div>
            <p className="font-bold theme-text">You&apos;re viewing a shared team.</p>
            <p className="text-sm theme-text-muted">Saving it replaces the team saved in this browser.</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => router.replace("/team")} className="h-11 px-5 rounded-xl font-bold theme-text-muted hover:theme-text hover:bg-white/10 transition-colors">
              Back to my team
            </button>
            <button onClick={saveShared} className="h-11 px-5 rounded-xl font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-lg active:scale-95 transition-all">
              Save as my team
            </button>
          </div>
        </div>
      )}

      <header className="flex flex-col md:flex-row md:items-end gap-4 justify-between">
        <div className="min-w-0 flex-1">
          <span className="text-sm font-bold text-yellow-500 uppercase opacity-60 block">Team builder</span>
          {readOnly ? (
            <h1 className="text-4xl sm:text-5xl font-black theme-text truncate">{team.name || "Shared team"}</h1>
          ) : (
            <>
              <label htmlFor="team-name" className="sr-only">Team name</label>
              <input
                id="team-name"
                value={team.name}
                onChange={(e) => update({ name: e.target.value.slice(0, 40) })}
                placeholder="Name your team"
                className="w-full bg-transparent text-4xl sm:text-5xl font-black theme-text placeholder:opacity-30 focus:outline-none border-b-2 border-transparent focus:border-yellow-500/60 transition-colors"
              />
            </>
          )}
          <p className="theme-text-muted mt-1">
            {team.members.length}/{TEAM_SIZE} Pokémon{readOnly ? "" : " · Saved in this browser"}
          </p>
        </div>

        <div className="flex gap-2 shrink-0">
          <button
            onClick={copyShareLink}
            disabled={!team.members.length}
            className="h-12 px-5 rounded-xl font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-lg active:scale-95 transition-all disabled:opacity-40 disabled:pointer-events-none"
          >
            Copy share link
          </button>
          {!readOnly && (
            <button
              onClick={() => setConfirmClear(true)}
              disabled={!team.members.length}
              className="h-12 px-5 rounded-xl font-bold theme-bg-elevated border theme-border theme-text hover:border-red-500/50 hover:text-red-400 transition-all disabled:opacity-40 disabled:pointer-events-none"
            >
              Clear team
            </button>
          )}
        </div>
      </header>

      <section aria-label="Team" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {team.members.map((member, index) => (
          <TeamSlot
            key={member.id}
            pokemon={pokemonById.get(member.id)}
            moves={member.moves.flatMap((id) => moveById.get(id) ?? [])}
            readOnly={readOnly}
            onEditMoves={() => setEditingMoves(index)}
            onRemove={() => removeMember(index)}
          />
        ))}

        {!readOnly &&
          Array.from({ length: TEAM_SIZE - team.members.length }, (_, i) => (
            <button
              key={`empty-${i}`}
              onClick={() => setPicking(true)}
              className="group min-h-[200px] sm:min-h-[320px] flex flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed theme-border hover:border-yellow-500/60 hover:bg-white/5 transition-all"
            >
              <span className="w-14 h-14 rounded-full bg-red-600 text-white text-3xl font-black flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-90 transition-transform">
                +
              </span>
              <span className="font-bold theme-text-muted group-hover:theme-text">Add Pokémon</span>
            </button>
          ))}
      </section>

      {!readOnly && !team.members.length && (
        <p className="text-center theme-text-muted -mt-4">
          Your team is empty. Add up to {TEAM_SIZE} Pokémon to see how they hold up against every type.
        </p>
      )}

      <TeamAnalysis
        types={types}
        defense={defense}
        coverage={coverage}
        hasMembers={memberTypes.length > 0}
        hasDamagingMoves={damagingMoveTypes.length > 0}
      />

      {picking && !full && <PokemonPicker takenIds={ids} onPick={addMember} onClose={() => setPicking(false)} />}

      {editing && (
        <MovePicker
          pokemonId={editing.id}
          pokemonName={pokemonById.get(editing.id)?.name ?? ""}
          selected={editing.moves}
          onSave={(moves) => saveMoves(editingMoves!, moves)}
          onClose={() => setEditingMoves(null)}
        />
      )}

      {confirmClear && (
        <Modal
          title={`Remove all ${team.members.length} Pokémon?`}
          description="Your team and its moves will be cleared. This can't be undone."
          onClose={() => setConfirmClear(false)}
          footer={
            <>
              <button onClick={() => setConfirmClear(false)} className="h-12 px-6 rounded-xl font-bold theme-text-muted hover:theme-text hover:bg-white/10 transition-colors">
                Keep team
              </button>
              <button
                onClick={() => {
                  setTeam({ name: "", members: [] })
                  setConfirmClear(false)
                }}
                className="h-12 px-6 rounded-xl font-bold bg-red-600 hover:bg-red-500 text-white shadow-lg active:scale-95 transition-all"
              >
                Clear team
              </button>
            </>
          }
        >
          <p className="theme-text-muted">You can build a new one right away.</p>
        </Modal>
      )}

      {manualLink && (
        <Modal
          title="Copy this link"
          description="Your browser didn't let us copy it automatically. Select the link and copy it."
          onClose={() => setManualLink("")}
        >
          <label htmlFor="share-link" className="sr-only">Share link</label>
          <input
            id="share-link"
            readOnly
            autoFocus
            value={manualLink}
            onFocus={(e) => e.target.select()}
            className="w-full h-12 px-4 rounded-xl bg-white/10 border theme-border theme-text font-bold focus:outline-none focus:ring-2 focus:ring-yellow-500/60"
          />
        </Modal>
      )}

      <div role="status" aria-live="polite" className="fixed left-1/2 -translate-x-1/2 bottom-28 md:bottom-8 z-[70] pointer-events-none">
        {toast && <p className="px-5 py-3 rounded-2xl bg-stone-900 text-white font-bold shadow-2xl border border-white/10">{toast}</p>}
      </div>
    </div>
  )
}
