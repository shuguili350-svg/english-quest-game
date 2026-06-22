import { Link, useParams } from 'react-router-dom'
import { getLevel } from '../data/helpers'

export default function PlayLevelPlaceholderPage() {
  const { levelId } = useParams<{ levelId: string }>()
  const level = levelId ? getLevel(levelId) : undefined

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-2xl font-bold text-quest-text">{level?.name ?? '关卡未找到'}</h1>
      <p className="text-quest-text/70">字母泡泡龙玩法将在 PR3 中实现</p>
      <Link to="/grades" className="text-quest-primary underline">
        返回年级选择
      </Link>
    </div>
  )
}
