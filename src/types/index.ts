export interface VocabWord {
  word: string
  zh: string
  letters: string[]
}

export interface Level {
  id: string
  name: string
  passScore: number
  words: VocabWord[]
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
