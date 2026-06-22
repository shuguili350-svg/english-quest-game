import { describe, expect, it } from 'vitest'
import { evaluateBadges } from './badges'
import { grades } from './levels'
import type { LevelResult } from '../types'

const firstTopic = grades[0].topics[0]

function passed(levelId: string, score: number): LevelResult {
  return { levelId, score, stars: score >= 100 ? 3 : score >= 80 ? 2 : 1, passed: true }
}

describe('evaluateBadges', () => {
  it('awards no badges with no results', () => {
    expect(evaluateBadges({})).toEqual([])
  })

  it('awards "starter" after the first passed level', () => {
    const results = { 'g1-animals-1': passed('g1-animals-1', 70) }
    expect(evaluateBadges(results)).toContain('starter')
  })

  it('awards "three-star" only when a result has 3 stars', () => {
    const noStars = { 'g1-animals-1': passed('g1-animals-1', 70) }
    expect(evaluateBadges(noStars)).not.toContain('three-star')

    const withThreeStars = { 'g1-animals-1': passed('g1-animals-1', 100) }
    expect(evaluateBadges(withThreeStars)).toContain('three-star')
  })

  it('awards "topic-master" only when every level in the first topic is passed', () => {
    const partial = { [firstTopic.levels[0].id]: passed(firstTopic.levels[0].id, 70) }
    expect(evaluateBadges(partial)).not.toContain('topic-master')

    const complete = Object.fromEntries(
      firstTopic.levels.map((level) => [level.id, passed(level.id, 70)]),
    )
    expect(evaluateBadges(complete)).toContain('topic-master')
  })
})
