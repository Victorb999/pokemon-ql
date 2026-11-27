export interface Efficacy {
  damage_type_id?: number | null
  target_type_id?: number | null
  damage_factor: number
}

export interface DefenseRow {
  typeId: number
  weak: number
  resist: number
  immune: number
}

// damage_factor is a percentage: 0, 50, 100 or 200.
const buildChart = (efficacy: Efficacy[]) => {
  const chart = new Map<string, number>()
  for (const e of efficacy) chart.set(`${e.damage_type_id}-${e.target_type_id}`, e.damage_factor / 100)
  return (attack: number, target: number) => chart.get(`${attack}-${target}`) ?? 1
}

// For each attacking type: how many team members take extra, reduced or no damage.
export const analyzeDefense = (efficacy: Efficacy[], typeIds: number[], memberTypes: number[][]): DefenseRow[] => {
  const factor = buildChart(efficacy)
  return typeIds.map((attack) => {
    const row = { typeId: attack, weak: 0, resist: 0, immune: 0 }
    for (const types of memberTypes) {
      const m = types.reduce((acc, target) => acc * factor(attack, target), 1)
      if (m === 0) row.immune++
      else if (m > 1) row.weak++
      else if (m < 1) row.resist++
    }
    return row
  })
}

// Threat: at least 2 members weak to it and nobody resisting or immune.
export const isThreat = (row: DefenseRow) => row.weak >= 2 && row.resist + row.immune === 0

// Defending types that at least one of the move types hits super-effectively.
export const analyzeCoverage = (efficacy: Efficacy[], typeIds: number[], moveTypeIds: number[]) => {
  const factor = buildChart(efficacy)
  return new Set(typeIds.filter((target) => moveTypeIds.some((attack) => factor(attack, target) > 1)))
}
