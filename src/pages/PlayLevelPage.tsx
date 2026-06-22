import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { getLevel } from '../data/helpers'
import BubblePopGame from '../game/BubblePopGame'
import { buildLevelResult } from '../game/scoring'
import { useProgressStore } from '../store/progressStore'

export default function PlayLevelPage() {
  const { levelId } = useParams<{ levelId: string }>()
  const level = levelId ? getLevel(levelId) : undefined
  const recordResult = useProgressStore((s) => s.recordResult)
  const [finalScore, setFinalScore] = useState<number | null>(null)

  if (!level || !levelId) return <Navigate to="/grades" replace />

  function handleComplete(score: number) {
    recordResult(buildLevelResult(levelId!, score, level!.passScore))
    setFinalScore(score)
  }

  if (finalScore !== null) {
    const passed = finalScore >= level.passScore
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
        <h1 className="text-2xl font-bold text-quest-text">
          {passed ? '🎉 通关成功！' : '再试一次吧'}
        </h1>
        <p className="text-quest-text/70">本关得分：{finalScore}</p>
        <Link to={`/play/${levelId}`} className="text-quest-primary underline">
          重新挑战
        </Link>
        <Link to="/grades" className="text-quest-primary underline">
          返回年级选择
        </Link>
      </div>
    )
  }

  return <BubblePopGame level={level} onComplete={handleComplete} />
}
