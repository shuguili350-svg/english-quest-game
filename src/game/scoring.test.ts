import { describe, expect, it } from 'vitest'
import { averageScore, buildLevelResult, pronunciationScore, scoreToStars, shuffle, wordScore } from './scoring'

describe('wordScore', () => {
  it('returns 100 for a perfect word', () => {
    expect(wordScore(0)).toBe(100)
  })

  it('deducts 20 points per mistake', () => {
    expect(wordScore(1)).toBe(80)
    expect(wordScore(2)).toBe(60)
  })

  it('floors at 0', () => {
    expect(wordScore(10)).toBe(0)
  })
})

describe('pronunciationScore', () => {
  it('scales with similarity for a perfect first attempt', () => {
    expect(pronunciationScore(1, 0)).toBe(100)
    expect(pronunciationScore(0.8, 0)).toBe(80)
  })

  it('deducts 10 points per retry', () => {
    expect(pronunciationScore(1, 1)).toBe(90)
    expect(pronunciationScore(1, 2)).toBe(80)
  })

  it('floors at 0', () => {
    expect(pronunciationScore(0, 20)).toBe(0)
  })
})

describe('averageScore', () => {
  it('averages and rounds scores', () => {
    expect(averageScore([100, 80, 60])).toBe(80)
    expect(averageScore([100, 87])).toBe(94)
  })

  it('returns 0 for an empty list', () => {
    expect(averageScore([])).toBe(0)
  })
})

describe('scoreToStars', () => {
  it('maps score ranges to star counts', () => {
    expect(scoreToStars(100)).toBe(3)
    expect(scoreToStars(80)).toBe(2)
    expect(scoreToStars(99)).toBe(2)
    expect(scoreToStars(60)).toBe(1)
    expect(scoreToStars(0)).toBe(1)
  })
})

describe('buildLevelResult', () => {
  it('marks the level as passed when score meets the pass threshold', () => {
    const result = buildLevelResult('level-1', 75, 60)
    expect(result).toEqual({ levelId: 'level-1', score: 75, stars: 1, passed: true })
  })

  it('marks the level as failed when score is below the pass threshold', () => {
    const result = buildLevelResult('level-1', 40, 60)
    expect(result.passed).toBe(false)
  })
})

describe('shuffle', () => {
  it('preserves all elements without mutating the input', () => {
    const input = [1, 2, 3, 4, 5]
    const result = shuffle(input)
    expect(result).toHaveLength(input.length)
    expect([...result].sort()).toEqual(input)
    expect(input).toEqual([1, 2, 3, 4, 5])
  })
})
