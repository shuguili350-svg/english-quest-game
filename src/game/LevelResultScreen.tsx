import { Link } from 'react-router-dom'
import { scoreToStars } from './scoring'

interface LevelResultScreenProps {
  score: number
  passScore: number
  levelId: string
  topicLink: string
}

const MESSAGES_BY_STARS: Record<0 | 1 | 2 | 3, string[]> = {
  0: ['再试一次，你可以的！', '差一点就过关啦，加油！', '别灰心，小怪兽再闯一次！'],
  1: ['过关啦！再练练能拿更多星星哦', '不错，继续加油拿满星！', '闯过去了，下次冲刺三星！'],
  2: ['很棒，只差一点就满星啦！', '厉害！再接再厉拿三星！', '快要全垒打了，加油！'],
  3: ["You're amazing!", '完美通关，满星达成！🌟', '太棒了，你是英语小天才！'],
}

const TITLE_BY_STARS: Record<0 | 1 | 2 | 3, string> = {
  0: '还差一点',
  1: '🎉 通关成功！',
  2: '🎉 通关成功！',
  3: '🏆 完美通关！',
}

const MASCOT_BY_STARS: Record<0 | 1 | 2 | 3, string> = {
  0: '🦉',
  1: '🐣',
  2: '🐥',
  3: '🦄',
}

const CONFETTI = ['🎉', '✨', '⭐', '🎊', '🌟']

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
  const message = pickMessage(MESSAGES_BY_STARS[stars])

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center gap-4 overflow-hidden px-6 text-center">
      {stars === 3 && (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {CONFETTI.map((emoji, i) => (
            <span
              key={i}
              className="animate-confetti absolute top-0 text-2xl"
              style={{ left: `${10 + i * 18}%`, animationDelay: `${i * 0.2}s` }}
            >
              {emoji}
            </span>
          ))}
        </div>
      )}

      <p className="text-5xl">{MASCOT_BY_STARS[stars]}</p>
      <h1 className="text-2xl font-bold text-quest-text">{TITLE_BY_STARS[stars]}</h1>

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
