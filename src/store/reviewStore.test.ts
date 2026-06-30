import { beforeEach, describe, expect, it } from 'vitest'
import { selectReviewList, useReviewStore } from './reviewStore'

const PID = 'test-profile'

describe('reviewStore', () => {
  beforeEach(() => {
    useReviewStore.setState({ byProfile: {} })
  })

  it('adds a new mistake with count 1', () => {
    useReviewStore.getState().recordMistake(PID, { id: 'cat', front: 'cat', back: '猫' })
    expect(useReviewStore.getState().byProfile[PID].cat.count).toBe(1)
  })

  it('increments count on repeated mistakes', () => {
    const { recordMistake } = useReviewStore.getState()
    recordMistake(PID, { id: 'cat', front: 'cat', back: '猫' })
    recordMistake(PID, { id: 'cat', front: 'cat', back: '猫' })
    expect(useReviewStore.getState().byProfile[PID].cat.count).toBe(2)
  })

  it('removes an item when mastered', () => {
    const { recordMistake, markMastered } = useReviewStore.getState()
    recordMistake(PID, { id: 'cat', front: 'cat', back: '猫' })
    markMastered(PID, 'cat')
    expect(useReviewStore.getState().byProfile[PID].cat).toBeUndefined()
  })

  it('keeps mistakes separate per profile', () => {
    const { recordMistake } = useReviewStore.getState()
    recordMistake('a', { id: 'cat', front: 'cat', back: '猫' })
    recordMistake('b', { id: 'dog', front: 'dog', back: '狗' })
    expect(useReviewStore.getState().byProfile.a.cat).toBeDefined()
    expect(useReviewStore.getState().byProfile.a.dog).toBeUndefined()
    expect(useReviewStore.getState().byProfile.b.dog).toBeDefined()
  })

  it('sorts the review list by most-missed first', () => {
    const { recordMistake } = useReviewStore.getState()
    recordMistake(PID, { id: 'cat', front: 'cat', back: '猫' })
    recordMistake(PID, { id: 'dog', front: 'dog', back: '狗' })
    recordMistake(PID, { id: 'dog', front: 'dog', back: '狗' })
    const list = selectReviewList(useReviewStore.getState().byProfile[PID])
    expect(list[0].id).toBe('dog')
    expect(list[1].id).toBe('cat')
  })
})
