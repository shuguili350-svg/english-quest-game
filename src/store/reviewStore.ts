import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { LEGACY_PROFILE_ID, useProfileStore } from './profileStore'

export interface ReviewItem {
  /** Stable key, e.g. the word or `grammar:<prompt>`. */
  id: string
  front: string
  back: string
  /** Times this item has been answered incorrectly. */
  count: number
  lastMissed: number
}

interface ReviewState {
  byProfile: Record<string, Record<string, ReviewItem>>
  recordMistake: (profileId: string, item: Omit<ReviewItem, 'count' | 'lastMissed'>) => void
  markMastered: (profileId: string, id: string) => void
  clearAll: (profileId: string) => void
}

export const useReviewStore = create<ReviewState>()(
  persist(
    (set) => ({
      byProfile: {},
      recordMistake: (profileId, item) =>
        set((state) => {
          const items = state.byProfile[profileId] ?? {}
          const existing = items[item.id]
          const next: ReviewItem = existing
            ? { ...existing, count: existing.count + 1, lastMissed: Date.now() }
            : { ...item, count: 1, lastMissed: Date.now() }
          return { byProfile: { ...state.byProfile, [profileId]: { ...items, [item.id]: next } } }
        }),
      markMastered: (profileId, id) =>
        set((state) => {
          const items = { ...(state.byProfile[profileId] ?? {}) }
          delete items[id]
          return { byProfile: { ...state.byProfile, [profileId]: items } }
        }),
      clearAll: (profileId) =>
        set((state) => ({ byProfile: { ...state.byProfile, [profileId]: {} } })),
    }),
    {
      name: 'english-quest-review',
      version: 1,
      migrate: (persisted) => {
        const old = persisted as { items?: Record<string, ReviewItem> } | undefined
        if (old?.items) return { byProfile: { [LEGACY_PROFILE_ID]: old.items } }
        return persisted
      },
    },
  ),
)

/** Returns review items sorted by most-missed first, then most recent. */
export function selectReviewList(items: Record<string, ReviewItem>): ReviewItem[] {
  return Object.values(items).sort(
    (a, b) => b.count - a.count || b.lastMissed - a.lastMissed,
  )
}

const EMPTY_ITEMS: Record<string, ReviewItem> = {}

export function useActiveReviewItems(): Record<string, ReviewItem> {
  const activeProfileId = useProfileStore((s) => s.activeProfileId)
  return useReviewStore((s) => (activeProfileId ? (s.byProfile[activeProfileId] ?? EMPTY_ITEMS) : EMPTY_ITEMS))
}

export function useRecordMistake(): (item: Omit<ReviewItem, 'count' | 'lastMissed'>) => void {
  const activeProfileId = useProfileStore((s) => s.activeProfileId)
  const recordMistake = useReviewStore((s) => s.recordMistake)
  return (item) => {
    if (activeProfileId) recordMistake(activeProfileId, item)
  }
}

export function useMarkMastered(): (id: string) => void {
  const activeProfileId = useProfileStore((s) => s.activeProfileId)
  const markMastered = useReviewStore((s) => s.markMastered)
  return (id) => {
    if (activeProfileId) markMastered(activeProfileId, id)
  }
}

export function useClearReview(): () => void {
  const activeProfileId = useProfileStore((s) => s.activeProfileId)
  const clearAll = useReviewStore((s) => s.clearAll)
  return () => {
    if (activeProfileId) clearAll(activeProfileId)
  }
}
