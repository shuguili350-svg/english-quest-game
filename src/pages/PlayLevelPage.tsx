import { useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { getLevel, getLevelLocation } from '../data/helpers'
import BubblePopGame from '../game/BubblePopGame'
import ListenChooseGame from '../game/ListenChooseGame'
import LevelResultScreen from '../game/LevelResultScreen'
import { buildLevelResult } from '../game/scoring'
import { useProgressStore } from '../store/progressStore'

export default function PlayLevelPage() {
  const { levelId } = useParams<{ levelId: string }>()
  const level = levelId ? getLevel(levelId) : undefined
  const location = levelId ? getLevelLocation(levelId) : undefined
  const recordResult = useProgressStore((s) => s.recordResult)
  const [finalScore, setFinalScore] = useState<number | null>(null)

  if (!level || !levelId || !location) return <Navigate to="/grades" replace />

  function handleComplete(score: number) {
    recordResult(buildLevelResult(levelId!, score, level!.passScore))
    setFinalScore(score)
  }

  if (finalScore !== null) {
    return (
      <LevelResultScreen
        score={finalScore}
        passScore={level.passScore}
        levelId={levelId}
        topicLink={`/grades/${location.gradeId}/${location.topicId}`}
      />
    )
  }

  return level.mode === 'listening' ? (
    <ListenChooseGame level={level} onComplete={handleComplete} />
  ) : (
    <BubblePopGame level={level} onComplete={handleComplete} />
  )
}
