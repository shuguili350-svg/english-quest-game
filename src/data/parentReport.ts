import type { Grade, LevelResult } from '../types'
import type { ReviewItem } from '../store/reviewStore'
import { skillRadarFromResults, type Skill } from './analytics'
import { selectReviewList } from '../store/reviewStore'

export interface GradeProgress {
  gradeId: string
  gradeName: string
  passedLevels: number
  totalLevels: number
}

export interface ParentReport {
  totalLevels: number
  passedLevels: number
  completionRate: number
  totalStars: number
  skillRadar: Record<Skill, number>
  perGrade: GradeProgress[]
  mistakeCount: number
  topMistakes: ReviewItem[]
}

/** Builds a parent-facing summary from progress/review state. Pure and testable. */
export function buildParentReport(
  grades: Grade[],
  results: Record<string, LevelResult>,
  reviewItems: Record<string, ReviewItem>,
): ParentReport {
  let totalLevels = 0
  let passedLevels = 0
  let totalStars = 0
  const perGrade: GradeProgress[] = []

  for (const grade of grades) {
    let gradeTotal = 0
    let gradePassed = 0
    for (const topic of grade.topics) {
      for (const level of topic.levels) {
        gradeTotal += 1
        const result = results[level.id]
        if (result?.passed) {
          gradePassed += 1
          totalStars += result.stars
        }
      }
    }
    totalLevels += gradeTotal
    passedLevels += gradePassed
    perGrade.push({ gradeId: grade.id, gradeName: grade.name, passedLevels: gradePassed, totalLevels: gradeTotal })
  }

  return {
    totalLevels,
    passedLevels,
    completionRate: totalLevels ? Math.round((passedLevels / totalLevels) * 100) : 0,
    totalStars,
    skillRadar: skillRadarFromResults(results),
    perGrade,
    mistakeCount: Object.keys(reviewItems).length,
    topMistakes: selectReviewList(reviewItems).slice(0, 5),
  }
}
