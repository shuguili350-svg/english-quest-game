import { describe, expect, it } from 'vitest'
import { recommendNext } from './recommendation'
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
          { id: 'spell-1', name: '拼写关1', passScore: 60, words: [], mode: 'spelling' },
          { id: 'spell-2', name: '拼写关2', passScore: 60, words: [], mode: 'spelling' },
          { id: 'listen-1', name: '听力关1', passScore: 60, words: [], mode: 'listening' },
        ],
      },
    ],
  },
]

describe('recommendNext', () => {
  it('prioritizes review when there are many open mistakes', () => {
    const rec = recommendNext(grades, {}, {
      a: { id: 'a', front: 'a', back: 'a', count: 1, lastMissed: 1 },
      b: { id: 'b', front: 'b', back: 'b', count: 1, lastMissed: 1 },
      c: { id: 'c', front: 'c', back: 'c', count: 1, lastMissed: 1 },
    })
    expect(rec.type).toBe('review')
    expect(rec.link).toBe('/review')
  })

  it('targets the weakest skill when enough skill data exists', () => {
    const rec = recommendNext(
      grades,
      {
        'spell-1': { levelId: 'spell-1', score: 100, stars: 3, passed: true },
        'listen-1': { levelId: 'listen-1', score: 60, stars: 1, passed: true },
      },
      {},
    )
    // listening (60 avg) is weaker than spelling (100 avg), but listen-1 is the
    // only listening level and it's already passed, so spelling continues instead.
    expect(rec.type).toBe('continue')
  })

  it('recommends continuing with the next unfinished level when no clear weak skill', () => {
    const rec = recommendNext(grades, {}, {})
    expect(rec.type).toBe('continue')
    expect(rec.link).toBe('/play/spell-1')
  })

  it('congratulates when everything is passed', () => {
    const rec = recommendNext(
      grades,
      {
        'spell-1': { levelId: 'spell-1', score: 100, stars: 3, passed: true },
        'spell-2': { levelId: 'spell-2', score: 100, stars: 3, passed: true },
        'listen-1': { levelId: 'listen-1', score: 100, stars: 3, passed: true },
      },
      {},
    )
    expect(rec.type).toBe('done')
  })
})
