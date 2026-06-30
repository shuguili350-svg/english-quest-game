import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import RadarChart from '../components/RadarChart'
import { SKILLS } from '../data/analytics'
import { buildParentReport } from '../data/parentReport'
import { grades } from '../data/levels'
import { useProgressStore } from '../store/progressStore'
import { useReviewStore } from '../store/reviewStore'
import { useStreakStore } from '../store/streakStore'

export default function ReportPage() {
  const results = useProgressStore((s) => s.results)
  const reviewItems = useReviewStore((s) => s.items)
  const currentStreak = useStreakStore((s) => s.currentStreak)
  const longestStreak = useStreakStore((s) => s.longestStreak)

  const report = useMemo(
    () => buildParentReport(grades, results, reviewItems),
    [results, reviewItems],
  )

  return (
    <div className="mx-auto max-w-md px-6 py-8 print:max-w-full">
      <div className="flex items-center justify-between print:hidden">
        <Link to="/" className="text-sm text-quest-secondary">
          ← 返回首页
        </Link>
        <button
          onClick={() => window.print()}
          className="rounded-lg bg-quest-primary px-3 py-1 text-xs font-semibold text-white"
        >
          🖨️ 打印/导出
        </button>
      </div>
      <h1 className="mt-3 text-2xl font-bold text-quest-text">👨‍👩‍👧 家长端学习报告</h1>
      <p className="mt-1 text-xs text-quest-text/50">数据来自本设备的学习记录</p>

      <div className="mt-4 grid grid-cols-3 gap-3 text-center">
        <div className="rounded-xl bg-white p-3 shadow">
          <p className="text-xl font-bold text-quest-secondary">{report.completionRate}%</p>
          <p className="text-[11px] text-quest-text/60">总体通关率</p>
        </div>
        <div className="rounded-xl bg-white p-3 shadow">
          <p className="text-xl font-bold text-quest-primary">⭐ {report.totalStars}</p>
          <p className="text-[11px] text-quest-text/60">累计星星</p>
        </div>
        <div className="rounded-xl bg-white p-3 shadow">
          <p className="text-xl font-bold text-orange-500">🔥 {currentStreak}</p>
          <p className="text-[11px] text-quest-text/60">连续学习(天)</p>
        </div>
      </div>
      <p className="mt-1 text-center text-[11px] text-quest-text/50">最长连续 {longestStreak} 天</p>

      <section className="mt-6 rounded-xl bg-white p-4 shadow">
        <h2 className="mb-3 font-semibold text-quest-text">各年级通关进度</h2>
        <div className="space-y-2">
          {report.perGrade.map((g) => {
            const pct = g.totalLevels ? Math.round((g.passedLevels / g.totalLevels) * 100) : 0
            return (
              <div key={g.gradeId}>
                <div className="flex justify-between text-xs text-quest-text/70">
                  <span>{g.gradeName}</span>
                  <span>
                    {g.passedLevels}/{g.totalLevels}
                  </span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-quest-accent/20">
                  <div
                    className="h-2 rounded-full bg-quest-secondary"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="mt-6 rounded-xl bg-white p-4 shadow">
        <h2 className="mb-2 font-semibold text-quest-text">听说读写能力雷达</h2>
        <RadarChart axes={SKILLS.map((label) => ({ label, value: report.skillRadar[label] }))} />
      </section>

      <section className="mt-6 rounded-xl bg-white p-4 shadow">
        <h2 className="mb-2 font-semibold text-quest-text">薄弱知识点（共 {report.mistakeCount} 项错题）</h2>
        {report.topMistakes.length === 0 ? (
          <p className="text-sm text-quest-text/50">暂无错题记录，保持得很棒！</p>
        ) : (
          <ul className="space-y-1">
            {report.topMistakes.map((item) => (
              <li key={item.id} className="flex justify-between text-sm text-quest-text/80">
                <span>
                  {item.front} <span className="text-quest-text/50">({item.back})</span>
                </span>
                <span className="text-quest-text/50">错 {item.count} 次</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
