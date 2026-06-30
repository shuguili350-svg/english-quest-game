export interface VocabWord {
  word: string
  zh: string
  letters: string[]
  emoji: string
}

export type GameMode = 'spelling' | 'listening' | 'pronunciation' | 'grammar' | 'matching'

export interface GrammarQuestion {
  /** Sentence containing a `___` blank, e.g. "I ___ a student." */
  prompt: string
  zh: string
  options: string[]
  answer: string
  explanation: string
}

export interface Level {
  id: string
  name: string
  passScore: number
  words: VocabWord[]
  mode?: GameMode
  questions?: GrammarQuestion[]
}

export interface Topic {
  id: string
  name: string
  levels: Level[]
}

export interface Grade {
  id: string
  name: string
  topics: Topic[]
}

export interface Badge {
  id: string
  name: string
  description: string
}

export interface LevelResult {
  levelId: string
  score: number
  stars: 1 | 2 | 3
  passed: boolean
}
