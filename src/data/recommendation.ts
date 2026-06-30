import type { Grade, LevelResult } from '../types'
import type { ReviewItem } from '../store/reviewStore'
import { modeToSkill, type Skill, SKILLS } from './analytics'
import { isLevelUnlocked } from './helpers'

export interface Recommendation {
  type: 'review' | 'practice' | 'continue' | 'done'
  title: string
  message: string
  link: string
}

const MISTAKE_THRESHOLD = 3

interface LevelLocation {
  gradeId: string
  topicId: string
  levelId: string
  levelName: string
  skill: Skill
}

/** Average score per skill, counting only skills with at least one passed level. */
function skillAverages(
  grades: Grade[],
  results: Record<string, LevelResult>,
): Partial<Record<Skill, number>> {
  const totals: Record<Skill, { sum: number; n: number }> = {
    听: { sum: 0, n: 0 },
    说: { sum: 0, n: 0 },
    读: { sum: 0, n: 0 },
    写: { sum: 0, n: 0 },
  }
  for (const grade of grades) {
    for (const topic of grade.topics) {
      for (const level of topic.levels) {
        const result = results[level.id]
        if (!result?.passed) continue
        const skill = modeToSkill(level.mode)
        totals[skill].sum += result.score
        totals[skill].n += 1
      }
    }
  }
  const averages: Partial<Record<Skill, number>> = {}
  for (const skill of SKILLS) {
    if (totals[skill].n > 0) averages[skill] = totals[skill].sum / totals[skill].n
  }
  return averages
}

/** First unlocked-but-not-passed level, optionally filtered to a target skill. */
function findNextLevel(
  grades: Grade[],
  isLevelPassed: (levelId: string) => boolean,
  targetSkill?: Skill,
): LevelLocation | undefined {
  for (const grade of grades) {
    for (const topic of grade.topics) {
      for (let i = 0; i < topic.levels.length; i++) {
        const level = topic.levels[i]
        if (isLevelPassed(level.id)) continue
        if (!isLevelUnlocked(topic, i, isLevelPassed)) continue
        const skill = modeToSkill(level.mode)
        if (targetSkill && skill !== targetSkill) continue
        return { gradeId: grade.id, topicId: topic.id, levelId: level.id, levelName: level.name, skill }
      }
    }
  }
  return undefined
}

const SKILL_LABELS: Record<Skill, string> = { 听: '听力', 说: '口语', 读: '阅读', 写: '拼写' }

/**
 * Rule-based "what to practice next" recommendation:
 * 1. Too many open mistakes → review them first.
 * 2. A skill is clearly weaker than the others → practice a level for that skill.
 * 3. Otherwise → continue with the next unfinished level.
 * 4. Nothing left to unlock → congratulate.
 */
export function recommendNext(
  grades: Grade[],
  results: Record<string, LevelResult>,
  reviewItems: Record<string, ReviewItem>,
): Recommendation {
  const isLevelPassed = (levelId: string) => results[levelId]?.passed ?? false
  const mistakeCount = Object.keys(reviewItems).length

  if (mistakeCount >= MISTAKE_THRESHOLD) {
    return {
      type: 'review',
      title: '先复习错题吧',
      message: `你有 ${mistakeCount} 个错题待复习，巩固一下印象更深哦`,
      link: '/review',
    }
  }

  const averages = skillAverages(grades, results)
  const skillsWithData = SKILLS.filter((s) => averages[s] !== undefined)
  if (skillsWithData.length >= 2) {
    const weakest = skillsWithData.reduce((a, b) => (averages[a]! <= averages[b]! ? a : b))
    const target = findNextLevel(grades, isLevelPassed, weakest)
    if (target) {
      return {
        type: 'practice',
        title: `加强一下"${SKILL_LABELS[weakest]}"`,
        message: `你的${SKILL_LABELS[weakest]}能力还有提升空间，试试「${target.levelName}」`,
        link: `/play/${target.levelId}`,
      }
    }
  }

  const next = findNextLevel(grades, isLevelPassed)
  if (next) {
    return {
      type: 'continue',
      title: '继续闯关',
      message: `接下来挑战「${next.levelName}」吧`,
      link: `/play/${next.levelId}`,
    }
  }

  return {
    type: 'done',
    title: '全部通关！',
    message: '你已经完成了所有关卡，太厉害了！',
    link: '/progress',
  }
}
