import { useMemo, useState } from 'react'
import type { GrammarQuestion, Level } from '../types'
import { playCorrectSound, playIncorrectSound } from './feedback'
import { averageScore, shuffle, wordScore } from './scoring'
import { useReviewStore } from '../store/reviewStore'

interface GrammarGameProps {
  level: Level
  onComplete: (score: number) => void
}

export default function GrammarGame({ level, onComplete }: GrammarGameProps) {
  const questions = useMemo<GrammarQuestion[]>(() => level.questions ?? [], [level])
  const [index, setIndex] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [scores, setScores] = useState<number[]>([])
  const [selected, setSelected] = useState<string | null>(null)
  const recordMistake = useReviewStore((s) => s.recordMistake)

  const question = questions[index]
  const options = useMemo(
    () => shuffle(question.options),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [index],
  )

  if (questions.length === 0) {
    onComplete(0)
    return null
  }

  function handleChoice(option: string) {
    if (selected) return
    setSelected(option)

    if (option === question.answer) {
      playCorrectSound()
      const updated = [...scores, wordScore(mistakes)]
      setTimeout(() => {
        if (index + 1 < questions.length) {
          setScores(updated)
          setIndex((i) => i + 1)
          setMistakes(0)
          setSelected(null)
        } else {
          onComplete(averageScore(updated))
        }
      }, 1100)
    } else {
      playIncorrectSound()
      setMistakes((m) => m + 1)
      recordMistake({
        id: `grammar:${question.prompt}`,
        front: question.prompt.replace('___', '____'),
        back: `${question.answer} — ${question.explanation}`,
      })
      setTimeout(() => setSelected(null), 1100)
    }
  }

  const answered = selected !== null
  const promptParts = question.prompt.split('___')

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 py-10">
      <div className="text-center">
        <p className="text-sm text-quest-text/60">
          题目 {index + 1} / {questions.length}
        </p>
        <h2 className="text-xl font-semibold text-quest-text">🗺️ 语法闯关地图</h2>
      </div>

      <div className="max-w-md text-center">
        <p className="text-2xl font-semibold text-quest-text">
          {promptParts[0]}
          <span className="mx-1 inline-block min-w-16 border-b-2 border-quest-primary px-2 text-quest-primary">
            {answered && selected === question.answer ? question.answer : '___'}
          </span>
          {promptParts[1]}
        </p>
        <p className="mt-2 text-quest-text/60">{question.zh}</p>
      </div>

      <div className="grid w-full max-w-sm grid-cols-1 gap-3">
        {options.map((option) => {
          const isSelected = selected === option
          const isAnswer = option === question.answer
          return (
            <button
              key={option}
              type="button"
              disabled={answered}
              onClick={() => handleChoice(option)}
              className={`rounded-xl border p-3 text-lg font-semibold shadow transition ${
                answered && isAnswer
                  ? 'border-green-400 bg-green-100 text-green-700'
                  : answered && isSelected && !isAnswer
                    ? 'border-red-400 bg-red-100 text-red-700'
                    : 'border-quest-accent/40 bg-white text-quest-text hover:-translate-y-1'
              }`}
            >
              {option}
            </button>
          )
        })}
      </div>

      {answered && (
        <p className="max-w-md text-center text-sm text-quest-secondary">💡 {question.explanation}</p>
      )}
    </div>
  )
}
