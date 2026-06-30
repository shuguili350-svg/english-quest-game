import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface StreakSnapshot {
  lastActiveDate: string | null // YYYY-MM-DD
  currentStreak: number
  longestStreak: number
}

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

interface StreakState extends StreakSnapshot {
  recordActivity: () => void
}

export const useStreakStore = create<StreakState>()(
  persist(
    (set, get) => ({
      lastActiveDate: null,
      currentStreak: 0,
      longestStreak: 0,
      recordActivity: () => {
        const { lastActiveDate, currentStreak, longestStreak } = get()
        set(advanceStreak({ lastActiveDate, currentStreak, longestStreak }, todayKey()))
      },
    }),
    { name: 'english-quest-streak' },
  ),
)
