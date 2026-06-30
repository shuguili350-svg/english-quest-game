import { useMemo } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { grades } from '../data/levels'
import { recommendNext } from '../data/recommendation'
import { useActiveResults } from '../store/progressStore'
import { useActiveReviewItems } from '../store/reviewStore'
import { useActiveStreak } from '../store/streakStore'
import { useProfileStore } from '../store/profileStore'

const navLinks = [
  { to: '/grades', icon: '🗺️', label: '开始闯关' },
  { to: '/progress', icon: '🏆', label: '我的进度' },
  { to: '/review', icon: '📒', label: '错题复习' },
  { to: '/stats', icon: '📊', label: '数据分析' },
  { to: '/report', icon: '👨‍👩‍👧', label: '家长报告' },
  { to: '/account', icon: '☁️', label: '云同步' },
]

export default function HomePage() {
  const { currentStreak, longestStreak } = useActiveStreak()
  const results = useActiveResults()
  const reviewItems = useActiveReviewItems()
  const profiles = useProfileStore((s) => s.profiles)
  const activeProfileId = useProfileStore((s) => s.activeProfileId)
  const activeProfile = profiles.find((p) => p.id === activeProfileId)
  const passedCount = Object.values(results).filter((r) => r.passed).length
  const recommendation = useMemo(
    () => recommendNext(grades, results, reviewItems),
    [results, reviewItems],
  )

  if (!activeProfileId) return <Navigate to="/profiles" replace />

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-10">
      <Link
        to="/profiles"
        className="flex items-center gap-1 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-quest-text shadow"
      >
        <span className="text-lg">{activeProfile?.avatar}</span>
        {activeProfile?.name}
        <span className="text-quest-text/40">▾</span>
      </Link>

      <div className="text-center">
        <p className="text-5xl">🦉</p>
        <h1 className="mt-3 text-3xl font-bold text-quest-text">英语闯关大冒险</h1>
        <p className="mt-2 text-quest-text/60">1-5 年级 · 边玩边学，轻松掌握英语</p>
      </div>

      <div className="mt-6 flex items-center gap-4 rounded-2xl bg-white px-6 py-4 shadow">
        <div className="text-center">
          <p className="text-2xl font-bold text-orange-500">🔥 {currentStreak}</p>
          <p className="text-xs text-quest-text/60">连续学习(天)</p>
        </div>
        <div className="h-8 w-px bg-quest-accent/30" />
        <div className="text-center">
          <p className="text-2xl font-bold text-quest-secondary">{passedCount}</p>
          <p className="text-xs text-quest-text/60">已通关</p>
        </div>
        <div className="h-8 w-px bg-quest-accent/30" />
        <div className="text-center">
          <p className="text-2xl font-bold text-quest-primary">{longestStreak}</p>
          <p className="text-xs text-quest-text/60">最长连续</p>
        </div>
      </div>

      <Link
        to="/grades"
        className="mt-8 rounded-2xl bg-quest-primary px-10 py-4 text-lg font-bold text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl active:scale-95"
      >
        🚀 开始学习
      </Link>

      <Link
        to={recommendation.link}
        className="mt-4 w-full max-w-sm rounded-xl bg-white p-4 text-left shadow transition hover:-translate-y-0.5"
      >
        <p className="text-xs font-semibold text-quest-secondary">🧭 为你推荐</p>
        <p className="mt-1 font-bold text-quest-text">{recommendation.title}</p>
        <p className="mt-0.5 text-xs text-quest-text/60">{recommendation.message}</p>
      </Link>

      <div className="mt-8 grid w-full max-w-sm grid-cols-3 gap-3">
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="flex flex-col items-center gap-1 rounded-xl bg-white p-3 text-center shadow transition hover:-translate-y-1"
          >
            <span className="text-xl">{link.icon}</span>
            <span className="text-[11px] text-quest-text/70">{link.label}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
