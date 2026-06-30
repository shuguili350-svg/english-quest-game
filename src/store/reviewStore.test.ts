import { beforeEach, describe, expect, it } from 'vitest'
import { selectReviewList, useReviewStore } from './reviewStore'

describe('reviewStore', () => {
  beforeEach(() => {
    useReviewStore.setState({ items: {} })
  })

  it('adds a new mistake with count 1', () => {
    useReviewStore.getState().recordMistake({ id: 'cat', front: 'cat', back: '猫' })
    expect(useReviewStore.getState().items.cat.count).toBe(1)
  })

  it('increments count on repeated mistakes', () => {
    const { recordMistake } = useReviewStore.getState()
    recordMistake({ id: 'cat', front: 'cat', back: '猫' })
    recordMistake({ id: 'cat', front: 'cat', back: '猫' })
    expect(useReviewStore.getState().items.cat.count).toBe(2)
  })

  it('removes an item when mastered', () => {
    const { recordMistake, markMastered } = useReviewStore.getState()
    recordMistake({ id: 'cat', front: 'cat', back: '猫' })
    markMastered('cat')
    expect(useReviewStore.getState().items.cat).toBeUndefined()
  })

  it('sorts the review list by most-missed first', () => {
    const { recordMistake } = useReviewStore.getState()
    recordMistake({ id: 'cat', front: 'cat', back: '猫' })
    recordMistake({ id: 'dog', front: 'dog', back: '狗' })
    recordMistake({ id: 'dog', front: 'dog', back: '狗' })
    const list = selectReviewList(useReviewStore.getState().items)
    expect(list[0].id).toBe('dog')
    expect(list[1].id).toBe('cat')
  })
})
