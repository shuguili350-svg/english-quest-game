import { grades } from './levels'
import type { Grade, Topic, Level } from '../types'

export function getGrade(gradeId: string): Grade | undefined {
  return grades.find((g) => g.id === gradeId)
}

export function getTopic(gradeId: string, topicId: string): Topic | undefined {
  return getGrade(gradeId)?.topics.find((t) => t.id === topicId)
}

/** All level IDs in content-tree order (grade → topic → level). */
export function allLevelIds(): string[] {
  const ids: string[] = []
  for (const grade of grades) {
    for (const topic of grade.topics) {
      for (const level of topic.levels) ids.push(level.id)
    }
  }
  return ids
}

export function getLevel(levelId: string): Level | undefined {
  for (const grade of grades) {
    for (const topic of grade.topics) {
      const level = topic.levels.find((l) => l.id === levelId)
      if (level) return level
    }
  }
  return undefined
}

export function getLevelLocation(
  levelId: string,
): { gradeId: string; topicId: string } | undefined {
  for (const grade of grades) {
    for (const topic of grade.topics) {
      if (topic.levels.some((l) => l.id === levelId)) {
        return { gradeId: grade.id, topicId: topic.id }
      }
    }
  }
  return undefined
}

/** Levels unlock sequentially: the first level of a topic is always unlocked;
 * subsequent levels unlock once the previous one has been passed. */
export function isLevelUnlocked(
  topic: Topic,
  levelIndex: number,
  isLevelPassed: (levelId: string) => boolean,
): boolean {
  if (levelIndex === 0) return true
  return isLevelPassed(topic.levels[levelIndex - 1].id)
}
