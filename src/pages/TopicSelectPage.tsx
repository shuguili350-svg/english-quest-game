import { Link, useParams, Navigate } from 'react-router-dom'
import { getGrade } from '../data/helpers'

export default function TopicSelectPage() {
  const { gradeId } = useParams<{ gradeId: string }>()
  const grade = gradeId ? getGrade(gradeId) : undefined

  if (!grade) return <Navigate to="/grades" replace />

  return (
    <div className="min-h-screen px-6 py-10">
      <Link to="/grades" className="text-sm text-quest-primary underline">
        ← 返回年级选择
      </Link>
      <h1 className="mb-8 mt-4 text-center text-3xl font-bold text-quest-text">
        {grade.name} · 选择主题
      </h1>
      <div className="mx-auto grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
        {grade.topics.map((topic) => (
          <Link
            key={topic.id}
            to={`/grades/${grade.id}/${topic.id}`}
            className="flex flex-col items-center justify-center rounded-2xl border border-quest-secondary/30 bg-white p-6 shadow transition hover:-translate-y-1 hover:shadow-lg"
          >
            <span className="text-xl font-semibold text-quest-text">{topic.name}</span>
            <span className="mt-1 text-sm text-quest-text/60">
              {topic.levels.length} 个关卡
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
