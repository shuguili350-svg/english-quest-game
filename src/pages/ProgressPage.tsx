import { Link } from 'react-router-dom'
import { badges, evaluateBadges } from '../data/badges'
import { useProgressStore } from '../store/progressStore'

export default function ProgressPage() {
  const results = useProgressStore((s) => s.results)
  const passedResults = Object.values(results).filter((r) => r.passed)
  const totalStars = passedResults.reduce((sum, r) => sum + r.stars, 0)
  const averageScore =
    passedResults.length > 0
      ? Math.round(passedResults.reduce((sum, r) => sum + r.score, 0) / passedResults.length)
      : 0
  const earnedBadgeIds = new Set(evaluateBadges(results))

  return (
    <div className="min-h-screen px-6 py-10">
      <Link to="/grades" className="text-sm text-quest-primary underline">
        ← 返回年级选择
      </Link>
      <h1 className="mb-8 mt-4 text-center text-3xl font-bold text-quest-text">我的进度</h1>

      <div className="mx-auto mb-8 grid max-w-xl grid-cols-3 gap-4 text-center">
        <div className="rounded-xl bg-white p-4 shadow">
          <p className="text-2xl font-bold text-quest-accent">⭐ {totalStars}</p>
          <p className="text-xs text-quest-text/60">累计星星</p>
        </div>
        <div className="rounded-xl bg-white p-4 shadow">
          <p className="text-2xl font-bold text-quest-secondary">{passedResults.length}</p>
          <p className="text-xs text-quest-text/60">通关关卡数</p>
        </div>
        <div className="rounded-xl bg-white p-4 shadow">
          <p className="text-2xl font-bold text-quest-primary">{averageScore}</p>
          <p className="text-xs text-quest-text/60">平均得分</p>
        </div>
      </div>

      <h2 className="mb-4 text-center text-xl font-semibold text-quest-text">成就徽章</h2>
      <div className="mx-auto grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
        {badges.map((badge) => {
          const earned = earnedBadgeIds.has(badge.id)
          return (
            <div
              key={badge.id}
              className={`rounded-xl border p-4 text-center shadow ${
                earned
                  ? 'border-quest-accent bg-white'
                  : 'border-gray-200 bg-gray-100 opacity-50'
              }`}
            >
              <p className="text-2xl">{earned ? '🏆' : '🔒'}</p>
              <p className="font-semibold text-quest-text">{badge.name}</p>
              <p className="text-xs text-quest-text/60">{badge.description}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
