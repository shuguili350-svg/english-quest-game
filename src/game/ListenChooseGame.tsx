import { useMemo, useState } from 'react'
import type { Level, VocabWord } from '../types'
import { pickDistractors } from '../data/wordBank'
import { playCorrectSound, playIncorrectSound } from './feedback'
import { averageScore, shuffle, wordScore } from './scoring'
import { useReviewStore } from '../store/reviewStore'

interface ListenChooseGameProps {
  level: Level
  onComplete: (score: number) => void
}

function speak(text: string) {
  if (typeof window === 'undefined' || !window.speechSynthesis) return
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'en-US'
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(utterance)
}

export default function ListenChooseGame({ level, onComplete }: ListenChooseGameProps) {
  const [wordIndex, setWordIndex] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [wordScores, setWordScores] = useState<number[]>([])
  const [selected, setSelected] = useState<string | null>(null)
  const recordMistake = useReviewStore((s) => s.recordMistake)

  const word = level.words[wordIndex]

  const options = useMemo<VocabWord[]>(() => {
    const distractors = pickDistractors(word, 3)
    return shuffle([word, ...distractors])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wordIndex])

  function handlePlay() {
    speak(word.word)
  }

  function handleChoice(choice: VocabWord) {
    if (selected) return
    setSelected(choice.zh)

    const correct = choice.zh === word.zh
    if (correct) {
      playCorrectSound()
      const score = wordScore(mistakes)
      const updatedScores = [...wordScores, score]

      setTimeout(() => {
        if (wordIndex + 1 < level.words.length) {
          setWordScores(updatedScores)
          setWordIndex((i) => i + 1)
          setMistakes(0)
          setSelected(null)
        } else {
          onComplete(averageScore(updatedScores))
        }
      }, 600)
    } else {
      playIncorrectSound()
      setMistakes((m) => m + 1)
      recordMistake({ id: word.word, front: word.word, back: word.zh })
      setTimeout(() => setSelected(null), 500)
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 px-6 py-10">
      <div className="text-center">
        <p className="text-sm text-quest-text/60">
          单词 {wordIndex + 1} / {level.words.length}
        </p>
        <h2 className="text-xl font-semibold text-quest-text">🕵️ 声音侦探社</h2>
      </div>

      <button
        type="button"
        onClick={handlePlay}
        className="flex h-20 w-20 items-center justify-center rounded-full bg-quest-secondary text-3xl text-white shadow transition hover:-translate-y-1 hover:shadow-lg active:scale-95"
        aria-label="播放发音"
      >
        🔊
      </button>

      <div className="grid w-full max-w-sm grid-cols-2 gap-3">
        {options.map((option) => {
          const isSelected = selected === option.zh
          const isCorrect = option.zh === word.zh
          const showResult = selected !== null

          return (
            <button
              key={option.word}
              type="button"
              disabled={showResult}
              onClick={() => handleChoice(option)}
              className={`rounded-xl border p-4 text-lg font-semibold shadow transition ${
                showResult && isSelected && isCorrect
                  ? 'border-green-400 bg-green-100 text-green-700'
                  : showResult && isSelected && !isCorrect
                    ? 'border-red-400 bg-red-100 text-red-700'
                    : 'border-quest-accent/40 bg-white text-quest-text hover:-translate-y-1'
              }`}
            >
              {showResult && <span className="mr-1">{option.emoji}</span>}
              {option.zh}
            </button>
          )
        })}
      </div>
    </div>
  )
}
