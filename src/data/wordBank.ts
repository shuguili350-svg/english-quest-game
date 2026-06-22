import { grades } from './levels'
import type { VocabWord } from '../types'

export const allWords: VocabWord[] = grades.flatMap((grade) =>
  grade.topics.flatMap((topic) => topic.levels.flatMap((level) => level.words)),
)

/** Picks `count` distractor words whose meaning differs from the correct word. */
export function pickDistractors(correct: VocabWord, count: number): VocabWord[] {
  const pool = allWords.filter((w) => w.zh !== correct.zh)
  const shuffled = [...pool].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}
