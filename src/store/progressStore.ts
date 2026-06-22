import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { LevelResult } from '../types'

interface ProgressState {
  results: Record<string, LevelResult>
  recordResult: (result: LevelResult) => void
  isLevelPassed: (levelId: string) => boolean
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      results: {},
      recordResult: (result) =>
        set((state) => {
          const existing = state.results[result.levelId]
          // Keep the best attempt so retrying a level can't lower a player's recorded score.
          const best = existing && existing.score >= result.score ? existing : result
          return { results: { ...state.results, [result.levelId]: best } }
        }),
      isLevelPassed: (levelId) => get().results[levelId]?.passed ?? false,
    }),
    { name: 'english-quest-progress' },
  ),
)
