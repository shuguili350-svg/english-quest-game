import type { LevelResult } from '../types'

/** Each mistake on a word lowers that word's score by 20 points, floored at 0. */
export function wordScore(mistakes: number): number {
  return Math.max(0, 100 - mistakes * 20)
}

/** Pronunciation score from similarity (0-1) and retry count: closer speech and
 * fewer retries score higher, floored at 0. */
export function pronunciationScore(similarity: number, mistakes: number): number {
  return Math.max(0, Math.round(similarity * 100) - mistakes * 10)
}

export function averageScore(wordScores: number[]): number {
  if (wordScores.length === 0) return 0
  const total = wordScores.reduce((sum, s) => sum + s, 0)
  return Math.round(total / wordScores.length)
}

export function scoreToStars(score: number): 1 | 2 | 3 {
  if (score >= 100) return 3
  if (score >= 80) return 2
  return 1
}

export function buildLevelResult(levelId: string, score: number, passScore: number): LevelResult {
  return {
    levelId,
    score,
    stars: scoreToStars(score),
    passed: score >= passScore,
  }
}

/** Fisher-Yates shuffle, returns a new array. */
export function shuffle<T>(items: T[]): T[] {
  const arr = [...items]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}
