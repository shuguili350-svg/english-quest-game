import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import LineChart from '../components/LineChart'
import RadarChart from '../components/RadarChart'
import { SKILLS, buildTrajectory, skillRadarFromResults } from '../data/analytics'
import { allLevelIds } from '../data/helpers'
import { useProgressStore } from '../store/progressStore'

export default function StatsPage() {
  const results = useProgressStore((s) => s.results)

  const trajectory = useMemo(
    () => buildTrajectory(results, allLevelIds()),
    [results],
  )
  const radar = useMemo(() => skillRadarFromResults(results), [results])

  const passedCount = trajectory.length
  const avg =
    passedCount > 0
      ? Math.round(trajectory.reduce((s, p) => s + p.score, 0) / passedCount)
      : 0

  return (
    <div className="mx-auto max-w-md px-6 py-8">
      <Link to="/grades" className="text-sm text-quest-secondary">
        ← 返回年级选择
      </Link>
      <h1 className="mt-3 text-2xl font-bold text-quest-text">📊 学习数据分析</h1>

      <div className="mt-4 grid grid-cols-2 gap-3 text-center">
        <div className="rounded-xl bg-white p-4 shadow">
          <p className="text-2xl font-bold text-quest-secondary">{passedCount}</p>
          <p className="text-xs text-quest-text/60">已通关关卡</p>
        </div>
        <div className="rounded-xl bg-white p-4 shadow">
          <p className="text-2xl font-bold text-quest-primary">{avg}</p>
          <p className="text-xs text-quest-text/60">平均得分</p>
        </div>
      </div>

      <section className="mt-6 rounded-xl bg-white p-4 shadow">
        <h2 className="mb-2 font-semibold text-quest-text">学习轨迹曲线</h2>
        <LineChart values={trajectory.map((p) => p.score)} />
      </section>

      <section className="mt-6 rounded-xl bg-white p-4 shadow">
        <h2 className="mb-2 font-semibold text-quest-text">听说读写能力雷达</h2>
        <RadarChart axes={SKILLS.map((label) => ({ label, value: radar[label] }))} />
        <div className="mt-2 grid grid-cols-4 gap-2 text-center text-xs text-quest-text/70">
          {SKILLS.map((s) => (
            <div key={s}>
              <span className="font-semibold text-quest-text">{s}</span> {radar[s]}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
