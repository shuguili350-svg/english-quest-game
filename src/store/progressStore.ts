import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { LevelResult } from '../types'
import { LEGACY_PROFILE_ID, useProfileStore } from './profileStore'

const EMPTY_RESULTS: Record<string, LevelResult> = {}

interface ProgressState {
  byProfile: Record<string, Record<string, LevelResult>>
  recordResult: (profileId: string, result: LevelResult) => void
  isLevelPassed: (profileId: string, levelId: string) => boolean
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      byProfile: {},
      recordResult: (profileId, result) =>
        set((state) => {
          const results = state.byProfile[profileId] ?? {}
          const existing = results[result.levelId]
          // Keep the best attempt so retrying a level can't lower a player's recorded score.
          const best = existing && existing.score >= result.score ? existing : result
          return {
            byProfile: {
              ...state.byProfile,
              [profileId]: { ...results, [result.levelId]: best },
            },
          }
        }),
      isLevelPassed: (profileId, levelId) => get().byProfile[profileId]?.[levelId]?.passed ?? false,
    }),
    {
      name: 'english-quest-progress',
      version: 1,
      migrate: (persisted) => {
        const old = persisted as { results?: Record<string, LevelResult> } | undefined
        if (old?.results) return { byProfile: { [LEGACY_PROFILE_ID]: old.results } }
        return persisted
      },
    },
  ),
)

/** Results for the currently active profile (empty object if no profile selected). */
export function useActiveResults(): Record<string, LevelResult> {
  const activeProfileId = useProfileStore((s) => s.activeProfileId)
  return useProgressStore((s) => (activeProfileId ? (s.byProfile[activeProfileId] ?? EMPTY_RESULTS) : EMPTY_RESULTS))
}

export function useIsLevelPassed(): (levelId: string) => boolean {
  const activeProfileId = useProfileStore((s) => s.activeProfileId)
  const isLevelPassed = useProgressStore((s) => s.isLevelPassed)
  return (levelId: string) => (activeProfileId ? isLevelPassed(activeProfileId, levelId) : false)
}

export function useRecordResult(): (result: LevelResult) => void {
  const activeProfileId = useProfileStore((s) => s.activeProfileId)
  const recordResult = useProgressStore((s) => s.recordResult)
  return (result: LevelResult) => {
    if (activeProfileId) recordResult(activeProfileId, result)
  }
}
