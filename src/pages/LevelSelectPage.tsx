import { Link, useParams, Navigate } from 'react-router-dom'
import { getTopic, isLevelUnlocked } from '../data/helpers'
import { useProgressStore } from '../store/progressStore'

export default function LevelSelectPage() {
  const { gradeId, topicId } = useParams<{ gradeId: string; topicId: string }>()
  const topic = gradeId && topicId ? getTopic(gradeId, topicId) : undefined
  const isLevelPassed = useProgressStore((s) => s.isLevelPassed)
  const results = useProgressStore((s) => s.results)

  if (!topic || !gradeId) return <Navigate to="/grades" replace />

  return (
    <div className="min-h-screen px-6 py-10">
      <Link to={`/grades/${gradeId}`} className="text-sm text-quest-primary underline">
        ← 返回主题选择
      </Link>
      <h1 className="mb-8 mt-4 text-center text-3xl font-bold text-quest-text">
        {topic.name} · 选择关卡
      </h1>
      <div className="mx-auto flex max-w-xl flex-col gap-3">
        {topic.levels.map((level, index) => {
          const unlocked = isLevelUnlocked(topic, index, isLevelPassed)
          const passed = isLevelPassed(level.id)
          const stars = results[level.id]?.stars

          const content = (
            <div
              className={`flex items-center justify-between rounded-xl border p-4 shadow ${
                unlocked
                  ? 'border-quest-accent/40 bg-white'
                  : 'border-gray-200 bg-gray-100 opacity-60'
              }`}
            >
              <div>
                <p className="font-semibold text-quest-text">{level.name}</p>
                <p className="text-xs text-quest-text/60">
                  {level.mode === 'grammar'
                    ? `${level.questions?.length ?? 0} 道题`
                    : `${level.words.length} 个单词`}{' '}
                  · 及格分 {level.passScore}
                </p>
              </div>
              <div className="text-right">
                {!unlocked && <span aria-hidden="true">🔒</span>}
                {passed && stars && <span aria-label={`${stars} stars`}>{'⭐'.repeat(stars)}</span>}
              </div>
            </div>
          )

          return unlocked ? (
            <Link key={level.id} to={`/play/${level.id}`}>
              {content}
            </Link>
          ) : (
            <div key={level.id}>{content}</div>
          )
        })}
      </div>
    </div>
  )
}
