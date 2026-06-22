import { describe, expect, it } from 'vitest'
import { getGrade, getLevel, getLevelLocation, getTopic, isLevelUnlocked } from './helpers'
import { grades } from './levels'

describe('lookup helpers', () => {
  it('finds a grade, topic, and level by id', () => {
    const grade = grades[0]
    const topic = grade.topics[0]
    const level = topic.levels[0]

    expect(getGrade(grade.id)).toBe(grade)
    expect(getTopic(grade.id, topic.id)).toBe(topic)
    expect(getLevel(level.id)).toBe(level)
  })

  it('returns undefined for unknown ids', () => {
    expect(getGrade('nope')).toBeUndefined()
    expect(getLevel('nope')).toBeUndefined()
  })

  it('locates the grade/topic a level belongs to', () => {
    const grade = grades[0]
    const topic = grade.topics[0]
    const level = topic.levels[0]

    expect(getLevelLocation(level.id)).toEqual({ gradeId: grade.id, topicId: topic.id })
  })
})

describe('isLevelUnlocked', () => {
  const topic = grades[0].topics[0]

  it('always unlocks the first level', () => {
    expect(isLevelUnlocked(topic, 0, () => false)).toBe(true)
  })

  it('unlocks subsequent levels only when the previous one passed', () => {
    expect(isLevelUnlocked(topic, 1, () => false)).toBe(false)
    expect(isLevelUnlocked(topic, 1, () => true)).toBe(true)
  })
})
