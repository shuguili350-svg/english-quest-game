import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { LEGACY_PROFILE_ID, useProfileStore } from './profileStore'

export interface StreakSnapshot {
  lastActiveDate: string | null // YYYY-MM-DD
  currentStreak: number
  longestStreak: number
}

const EMPTY_STREAK: StreakSnapshot = { lastActiveDate: null, currentStreak: 0, longestStreak: 0 }

/** Local date as YYYY-MM-DD (not UTC, so "today" matches the user's calendar). */
export function todayKey(d: Date = new Date()): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function daysBetween(a: string, b: string): number {
  const da = new Date(`${a}T00:00:00`)
  const db = new Date(`${b}T00:00:00`)
  return Math.round((db.getTime() - da.getTime()) / 86400000)
}

/** Pure streak transition: given previous snapshot and today's key, return the next snapshot. */
export function advanceStreak(prev: StreakSnapshot, today: string): StreakSnapshot {
  if (prev.lastActiveDate === today) return prev // already counted today

  let currentStreak: number
  if (prev.lastActiveDate && daysBetween(prev.lastActiveDate, today) === 1) {
    currentStreak = prev.currentStreak + 1 // consecutive day
  } else {
    currentStreak = 1 // first day or a gap resets the streak
  }

  return {
    lastActiveDate: today,
    currentStreak,
    longestStreak: Math.max(prev.longestStreak, currentStreak),
  }
}

interface StreakState {
  byProfile: Record<string, StreakSnapshot>
  recordActivity: (profileId: string) => void
}

export const useStreakStore = create<StreakState>()(
  persist(
    (set, get) => ({
      byProfile: {},
      recordActivity: (profileId) => {
        const prev = get().byProfile[profileId] ?? EMPTY_STREAK
        const next = advanceStreak(prev, todayKey())
        set((state) => ({ byProfile: { ...state.byProfile, [profileId]: next } }))
      },
    }),
    {
      name: 'english-quest-streak',
      version: 1,
      migrate: (persisted) => {
        const old = persisted as StreakSnapshot | undefined
        if (old?.lastActiveDate !== undefined) {
          return { byProfile: { [LEGACY_PROFILE_ID]: old } }
        }
        return persisted
      },
    },
  ),
)

export function useActiveStreak(): StreakSnapshot {
  const activeProfileId = useProfileStore((s) => s.activeProfileId)
  return useStreakStore((s) => (activeProfileId ? (s.byProfile[activeProfileId] ?? EMPTY_STREAK) : EMPTY_STREAK))
}

export function useRecordActivity(): () => void {
  const activeProfileId = useProfileStore((s) => s.activeProfileId)
  const recordActivity = useStreakStore((s) => s.recordActivity)
  return () => {
    if (activeProfileId) recordActivity(activeProfileId)
  }
}
