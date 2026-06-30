import { describe, expect, it } from 'vitest'
import { buildParentReport } from './parentReport'
import type { Grade } from '../types'

const grades: Grade[] = [
  {
    id: 'g1',
    name: '一年级',
    topics: [
      {
        id: 'g1-t1',
        name: '主题1',
        levels: [
          { id: 'g1-t1-1', name: '关卡1', passScore: 60, words: [], mode: 'spelling' },
          { id: 'g1-t1-2', name: '关卡2', passScore: 60, words: [], mode: 'listening' },
        ],
      },
    ],
  },
]

describe('buildParentReport', () => {
  it('summarizes completion rate, stars, and per-grade progress', () => {
    const report = buildParentReport(
      grades,
      {
        'g1-t1-1': { levelId: 'g1-t1-1', score: 90, stars: 3, passed: true },
      },
      {},
    )

    expect(report.totalLevels).toBe(2)
    expect(report.passedLevels).toBe(1)
    expect(report.completionRate).toBe(50)
    expect(report.totalStars).toBe(3)
    expect(report.perGrade).toEqual([
      { gradeId: 'g1', gradeName: '一年级', passedLevels: 1, totalLevels: 2 },
    ])
  })

  it('counts and ranks mistakes by frequency', () => {
    const report = buildParentReport(grades, {}, {
      cat: { id: 'cat', front: 'cat', back: '猫', count: 3, lastMissed: 1 },
      dog: { id: 'dog', front: 'dog', back: '狗', count: 5, lastMissed: 2 },
    })

    expect(report.mistakeCount).toBe(2)
    expect(report.topMistakes[0].id).toBe('dog')
  })

  it('handles empty progress without dividing by zero', () => {
    const report = buildParentReport([], {}, {})
    expect(report.completionRate).toBe(0)
  })
})
