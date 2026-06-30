import { describe, expect, it } from 'vitest'
import { advanceStreak, todayKey } from './streakStore'

const base = { lastActiveDate: null, currentStreak: 0, longestStreak: 0 }

describe('advanceStreak', () => {
  it('starts a streak at 1 on first activity', () => {
    const next = advanceStreak(base, '2026-06-24')
    expect(next.currentStreak).toBe(1)
    expect(next.longestStreak).toBe(1)
    expect(next.lastActiveDate).toBe('2026-06-24')
  })

  it('increments on a consecutive day', () => {
    const day1 = advanceStreak(base, '2026-06-24')
    const day2 = advanceStreak(day1, '2026-06-25')
    expect(day2.currentStreak).toBe(2)
    expect(day2.longestStreak).toBe(2)
  })

  it('does not double-count the same day', () => {
    const day1 = advanceStreak(base, '2026-06-24')
    const again = advanceStreak(day1, '2026-06-24')
    expect(again).toBe(day1)
  })

  it('resets to 1 after a gap but keeps the longest record', () => {
    const day1 = advanceStreak(base, '2026-06-24')
    const day2 = advanceStreak(day1, '2026-06-25')
    const afterGap = advanceStreak(day2, '2026-06-28')
    expect(afterGap.currentStreak).toBe(1)
    expect(afterGap.longestStreak).toBe(2)
  })
})

describe('todayKey', () => {
  it('formats as YYYY-MM-DD', () => {
    expect(todayKey(new Date(2026, 5, 4))).toBe('2026-06-04')
  })
})
