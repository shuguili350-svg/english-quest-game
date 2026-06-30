import { create } from 'zustand'
import { persist } from 'zustand/middleware'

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
  items: Record<string, ReviewItem>
  recordMistake: (item: Omit<ReviewItem, 'count' | 'lastMissed'>) => void
  markMastered: (id: string) => void
  clearAll: () => void
}

export const useReviewStore = create<ReviewState>()(
  persist(
    (set) => ({
      items: {},
      recordMistake: (item) =>
        set((state) => {
          const existing = state.items[item.id]
          const next: ReviewItem = existing
            ? { ...existing, count: existing.count + 1, lastMissed: Date.now() }
            : { ...item, count: 1, lastMissed: Date.now() }
          return { items: { ...state.items, [item.id]: next } }
        }),
      markMastered: (id) =>
        set((state) => {
          const next = { ...state.items }
          delete next[id]
          return { items: next }
        }),
      clearAll: () => set({ items: {} }),
    }),
    { name: 'english-quest-review' },
  ),
)

/** Returns review items sorted by most-missed first, then most recent. */
export function selectReviewList(items: Record<string, ReviewItem>): ReviewItem[] {
  return Object.values(items).sort(
    (a, b) => b.count - a.count || b.lastMissed - a.lastMissed,
  )
}
