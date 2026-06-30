import { useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { getLevel, getLevelLocation } from '../data/helpers'
import BubblePopGame from '../game/BubblePopGame'
import ListenChooseGame from '../game/ListenChooseGame'
import SpeakRepeatGame from '../game/SpeakRepeatGame'
import GrammarGame from '../game/GrammarGame'
import LevelResultScreen from '../game/LevelResultScreen'
import { buildLevelResult } from '../game/scoring'
import { useProgressStore } from '../store/progressStore'
import { useStreakStore } from '../store/streakStore'

export default function PlayLevelPage() {
  const { levelId } = useParams<{ levelId: string }>()
  const level = levelId ? getLevel(levelId) : undefined
  const location = levelId ? getLevelLocation(levelId) : undefined
  const recordResult = useProgressStore((s) => s.recordResult)
  const recordActivity = useStreakStore((s) => s.recordActivity)
  const [finalScore, setFinalScore] = useState<number | null>(null)

  if (!level || !levelId || !location) return <Navigate to="/grades" replace />

  function handleComplete(score: number) {
    recordResult(buildLevelResult(levelId!, score, level!.passScore))
    recordActivity()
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

  switch (level.mode) {
    case 'listening':
      return <ListenChooseGame level={level} onComplete={handleComplete} />
    case 'pronunciation':
      return <SpeakRepeatGame level={level} onComplete={handleComplete} />
    case 'grammar':
      return <GrammarGame level={level} onComplete={handleComplete} />
    default:
      return <BubblePopGame level={level} onComplete={handleComplete} />
  }
}
