import { Link } from 'react-router-dom'
import { scoreToStars } from './scoring'

interface LevelResultScreenProps {
  score: number
  passScore: number
  levelId: string
  topicLink: string
}

const PASS_MESSAGES = ["You're amazing!", '太棒了，继续保持！', '完美通关！']
const RETRY_MESSAGES = ['再试一次，你可以的！', '差一点就过关啦，加油！']

function pickMessage(messages: string[]) {
  return messages[Math.floor(Math.random() * messages.length)]
}

export default function LevelResultScreen({
  score,
  passScore,
  levelId,
  topicLink,
}: LevelResultScreenProps) {
  const passed = score >= passScore
  const stars = passed ? scoreToStars(score) : 0
  const message = passed ? pickMessage(PASS_MESSAGES) : pickMessage(RETRY_MESSAGES)

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-2xl font-bold text-quest-text">
        {passed ? '🎉 通关成功！' : '还差一点'}
      </h1>

      <div className="text-4xl" aria-label={`${stars} 颗星`}>
        {'⭐'.repeat(stars)}
        {'☆'.repeat(3 - stars)}
      </div>

      <p className="text-quest-text/70">本关得分：{score}（及格分 {passScore}）</p>
      <p className="font-medium text-quest-primary">{message}</p>

      <div className="mt-2 flex gap-4">
        <Link to={`/play/${levelId}`} className="text-quest-primary underline">
          重新挑战
        </Link>
        <Link to={topicLink} className="text-quest-primary underline">
          返回关卡列表
        </Link>
      </div>
    </div>
  )
}
