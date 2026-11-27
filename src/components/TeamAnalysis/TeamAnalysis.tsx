"use client"
import { DefenseRow, isThreat } from "@/src/lib/typeAnalysis"
import { LabelTypes } from "../LabelType/LabelType"

interface TeamAnalysisProps {
  types: { id: number; name: string }[]
  defense: DefenseRow[]
  coverage: Set<number>
  hasMembers: boolean
  hasDamagingMoves: boolean
}

const listNames = (names: string[]) =>
  names.length <= 1 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`

export const TeamAnalysis = ({ types, defense, coverage, hasMembers, hasDamagingMoves }: TeamAnalysisProps) => {
  const nameOf = (id: number) => types.find((t) => t.id === id)?.name ?? ""
  const threats = defense.filter(isThreat).map((r) => nameOf(r.typeId))
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

  return (
    <section className="grid lg:grid-cols-2 gap-6">
      <div className="theme-bg-elevated border theme-border rounded-3xl p-5 sm:p-6">
        <h2 className="text-2xl font-black theme-text">Defense</h2>
        <p className="text-sm theme-text-muted mb-4">How each attacking type hits your team.</p>

        {!hasMembers ? (
          <p className="theme-text-muted py-6">Add a Pokémon to see which types threaten your team.</p>
        ) : (
          <>
            <p className={`mb-4 p-3 rounded-xl font-bold text-sm ${threats.length ? "bg-red-500/15 text-red-400" : "bg-green-500/15 text-green-400"}`} aria-live="polite">
              {threats.length
                ? `Watch out for ${listNames(threats.map(cap))}: 2 or more of your Pokémon are weak to ${threats.length > 1 ? "them" : "it"} and none resist.`
                : "No major weak spots. No type hits 2 or more of your Pokémon without being resisted."}
            </p>
            <ul className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {defense.map((row) => (
                <li
                  key={row.typeId}
                  className={`p-2 rounded-xl border text-center ${isThreat(row) ? "border-red-500 bg-red-500/10" : "theme-border bg-white/5"}`}
                >
                  <LabelTypes name={nameOf(row.typeId)} />
                  <span className={`block text-xs font-bold ${row.weak ? "text-red-400" : "theme-text-muted opacity-50"}`}>{row.weak} weak</span>
                  <span className={`block text-xs font-bold ${row.resist + row.immune ? "text-green-400" : "theme-text-muted opacity-50"}`}>
                    {row.resist + row.immune} resist
                  </span>
                </li>
              ))}
            </ul>
            <p className="text-xs theme-text-muted mt-3">Weak: takes 2× or 4× damage. Resist: takes ½× or less, immunities included.</p>
          </>
        )}
      </div>

      <div className="theme-bg-elevated border theme-border rounded-3xl p-5 sm:p-6">
        <h2 className="text-2xl font-black theme-text">Coverage</h2>
        <p className="text-sm theme-text-muted mb-4">Types your moves hit for super-effective damage.</p>

        {!hasDamagingMoves ? (
          <p className="theme-text-muted py-6">Choose moves to see which types your team can hit hard.</p>
        ) : (
          <>
            <p className="mb-4 p-3 rounded-xl font-bold text-sm bg-blue-500/15 text-blue-400" aria-live="polite">
              Your moves hit {coverage.size} of {types.length} types for super-effective damage.
            </p>
            <ul className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {types.map((t) => {
                const hit = coverage.has(t.id)
                return (
                  <li key={t.id} className={`p-2 rounded-xl border text-center theme-border ${hit ? "bg-white/5" : "opacity-35 grayscale"}`}>
                    <LabelTypes name={t.name} />
                    <span className={`block text-xs font-bold ${hit ? "text-green-400" : "theme-text-muted"}`}>{hit ? "Covered" : "Not covered"}</span>
                  </li>
                )
              })}
            </ul>
          </>
        )}
      </div>
    </section>
  )
}
