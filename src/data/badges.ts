import type { Badge, LevelResult } from '../types'
import { grades } from './levels'

export const badges: Badge[] = [
  { id: 'starter', name: '启航者', description: '通关第一个关卡' },
  { id: 'three-star', name: '完美主义者', description: '获得一次三星评价' },
  { id: 'topic-master', name: '主题大师', description: '通关一个主题的所有关卡' },
]

const firstTopic = grades[0].topics[0]

export function evaluateBadges(results: Record<string, LevelResult>): string[] {
  const earned: string[] = []
  const passedResults = Object.values(results).filter((r) => r.passed)

  if (passedResults.length >= 1) earned.push('starter')
  if (passedResults.some((r) => r.stars === 3)) earned.push('three-star')
  if (firstTopic.levels.every((level) => results[level.id]?.passed)) {
    earned.push('topic-master')
  }

  return earned
}
