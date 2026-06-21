import { create } from 'zustand'
import type { LevelResult } from '../types'

interface ProgressState {
  results: Record<string, LevelResult>
  recordResult: (result: LevelResult) => void
  isLevelPassed: (levelId: string) => boolean
}

export const useProgressStore = create<ProgressState>((set, get) => ({
  results: {},
  recordResult: (result) =>
    set((state) => ({
      results: { ...state.results, [result.levelId]: result },
    })),
  isLevelPassed: (levelId) => get().results[levelId]?.passed ?? false,
}))
