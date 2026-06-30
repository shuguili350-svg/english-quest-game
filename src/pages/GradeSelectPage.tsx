import { Link } from 'react-router-dom'
import { grades } from '../data/levels'

export default function GradeSelectPage() {
  return (
    <div className="min-h-screen px-6 py-10">
      <div className="mb-4 flex justify-center gap-6">
        <Link to="/progress" className="text-sm text-quest-primary underline">
          🏆 我的进度
        </Link>
        <Link to="/review" className="text-sm text-quest-primary underline">
          📒 错题复习
        </Link>
        <Link to="/stats" className="text-sm text-quest-primary underline">
          📊 数据分析
        </Link>
      </div>
      <h1 className="mb-8 text-center text-3xl font-bold text-quest-text">选择年级</h1>
      <div className="mx-auto grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-3">
        {grades.map((grade) => (
          <Link
            key={grade.id}
            to={`/grades/${grade.id}`}
            className="flex flex-col items-center justify-center rounded-2xl border border-quest-primary/30 bg-white p-6 shadow transition hover:-translate-y-1 hover:shadow-lg"
          >
            <span className="text-xl font-semibold text-quest-text">{grade.name}</span>
            <span className="mt-1 text-sm text-quest-text/60">
              {grade.topics.length} 个主题
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
