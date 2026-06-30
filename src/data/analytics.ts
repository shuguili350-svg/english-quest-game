import type { GameMode, LevelResult } from '../types'
import { getLevel } from './helpers'

export type Skill = '听' | '说' | '读' | '写'

export const SKILLS: Skill[] = ['听', '说', '读', '写']

/** Maps a game mode to the listening/speaking/reading/writing skill it trains. */
export function modeToSkill(mode: GameMode | undefined): Skill {
  switch (mode) {
    case 'listening':
      return '听'
    case 'pronunciation':
      return '说'
    case 'grammar':
    case 'matching':
      return '读'
    default:
      return '写' // spelling
  }
}

export interface TrajectoryPoint {
  levelId: string
  score: number
}

/** Scores of passed levels, in the order levels appear in the content tree. */
export function buildTrajectory(
  results: Record<string, LevelResult>,
  order: string[],
): TrajectoryPoint[] {
  return order
    .map((levelId) => results[levelId])
    .filter((r): r is LevelResult => Boolean(r?.passed))
    .map((r) => ({ levelId: r.levelId, score: r.score }))
}

/** Average score per skill dimension (0 when no data for that skill). */
export function buildSkillRadar(
  results: Record<string, LevelResult>,
  modeOf: (levelId: string) => GameMode | undefined,
): Record<Skill, number> {
  const totals: Record<Skill, { sum: number; n: number }> = {
    听: { sum: 0, n: 0 },
    说: { sum: 0, n: 0 },
    读: { sum: 0, n: 0 },
    写: { sum: 0, n: 0 },
  }

  for (const result of Object.values(results)) {
    if (!result.passed) continue
    const skill = modeToSkill(modeOf(result.levelId))
    totals[skill].sum += result.score
    totals[skill].n += 1
  }

  return {
    听: totals.听.n ? Math.round(totals.听.sum / totals.听.n) : 0,
    说: totals.说.n ? Math.round(totals.说.sum / totals.说.n) : 0,
    读: totals.读.n ? Math.round(totals.读.sum / totals.读.n) : 0,
    写: totals.写.n ? Math.round(totals.写.sum / totals.写.n) : 0,
  }
}

/** Convenience wrapper that resolves a level's mode from the content tree. */
export function skillRadarFromResults(
  results: Record<string, LevelResult>,
): Record<Skill, number> {
  return buildSkillRadar(results, (levelId) => getLevel(levelId)?.mode)
}
