import { useMemo, useState } from 'react'
import type { Level } from '../types'
import { playCorrectSound, playIncorrectSound } from './feedback'
import { averageScore, shuffle, wordScore } from './scoring'
import { useReviewStore } from '../store/reviewStore'

interface Bubble {
  id: number
  letter: string
  used: boolean
}

interface BubblePopGameProps {
  level: Level
  onComplete: (score: number) => void
}

export default function BubblePopGame({ level, onComplete }: BubblePopGameProps) {
  const [wordIndex, setWordIndex] = useState(0)
  const [spelled, setSpelled] = useState<string[]>([])
  const [mistakes, setMistakes] = useState(0)
  const [wordScores, setWordScores] = useState<number[]>([])
  const [shake, setShake] = useState(false)
  const recordMistake = useReviewStore((s) => s.recordMistake)

  const word = level.words[wordIndex]

  const initialBubbles = useMemo<Bubble[]>(
    () => shuffle(word.letters.map((letter, id) => ({ id, letter, used: false }))),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )
  const [bubbleState, setBubbleState] = useState<Bubble[]>(initialBubbles)

  function handleLetterClick(bubble: Bubble) {
    if (bubble.used) return
    const expected = word.letters[spelled.length]

    if (bubble.letter === expected) {
      playCorrectSound()
      const nextSpelled = [...spelled, bubble.letter]
      setSpelled(nextSpelled)
      setBubbleState((prev) =>
        prev.map((b) => (b.id === bubble.id ? { ...b, used: true } : b)),
      )

      if (nextSpelled.length === word.letters.length) {
        const score = wordScore(mistakes)
        const updatedScores = [...wordScores, score]
        setWordScores(updatedScores)

        if (wordIndex + 1 < level.words.length) {
          setTimeout(() => {
            setWordIndex((i) => i + 1)
            setSpelled([])
            setMistakes(0)
            setBubbleState(
              shuffle(level.words[wordIndex + 1].letters.map((letter, id) => ({ id, letter, used: false }))),
            )
          }, 400)
        } else {
          setTimeout(() => onComplete(averageScore(updatedScores)), 400)
        }
      }
    } else {
      playIncorrectSound()
      // Record the word once per level attempt, on its first wrong tap.
      if (mistakes === 0) recordMistake({ id: word.word, front: word.word, back: word.zh })
      setMistakes((m) => m + 1)
      setShake(true)
      setTimeout(() => setShake(false), 300)
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 px-6 py-10">
      <div className="text-center">
        <p className="text-sm text-quest-text/60">
          单词 {wordIndex + 1} / {level.words.length}
        </p>
        <p className="text-5xl">{word.emoji}</p>
        <h2 className="text-3xl font-bold text-quest-text">{word.zh}</h2>
      </div>

      <div className="flex min-h-12 items-center gap-2">
        {word.letters.map((_, i) => (
          <span
            key={i}
            className="flex h-12 w-10 items-center justify-center rounded-lg border-b-4 border-quest-primary bg-white text-xl font-bold uppercase text-quest-text"
          >
            {spelled[i] ?? ''}
          </span>
        ))}
      </div>

      <div
        className={`flex flex-wrap justify-center gap-3 ${shake ? 'animate-shake' : ''}`}
      >
        {bubbleState.map((bubble) => (
          <button
            key={bubble.id}
            type="button"
            disabled={bubble.used}
            onClick={() => handleLetterClick(bubble)}
            className={`flex h-14 w-14 items-center justify-center rounded-full text-xl font-bold uppercase shadow transition ${
              bubble.used
                ? 'invisible'
                : 'bg-quest-accent text-quest-text hover:-translate-y-1 hover:shadow-lg active:scale-95'
            }`}
          >
            {bubble.letter}
          </button>
        ))}
      </div>
    </div>
  )
}
