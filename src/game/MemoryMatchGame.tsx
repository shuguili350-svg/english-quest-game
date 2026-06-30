import { useMemo, useState } from 'react'
import type { Level } from '../types'
import { playCorrectSound, playIncorrectSound } from './feedback'
import { averageScore, shuffle, wordScore } from './scoring'
import { useRecordMistake } from '../store/reviewStore'

interface MemoryMatchGameProps {
  level: Level
  onComplete: (score: number) => void
}

interface Card {
  id: number
  wordIndex: number
  kind: 'emoji' | 'text'
  matched: boolean
}

function buildCards(level: Level): Card[] {
  const cards: Card[] = level.words.flatMap((_, wordIndex) => [
    { id: wordIndex * 2, wordIndex, kind: 'emoji' as const, matched: false },
    { id: wordIndex * 2 + 1, wordIndex, kind: 'text' as const, matched: false },
  ])
  return shuffle(cards)
}

export default function MemoryMatchGame({ level, onComplete }: MemoryMatchGameProps) {
  const [cards, setCards] = useState<Card[]>(() => buildCards(level))
  const [flipped, setFlipped] = useState<number[]>([])
  const [mistakesSinceMatch, setMistakesSinceMatch] = useState(0)
  const [wordScores, setWordScores] = useState<number[]>([])
  const [combo, setCombo] = useState(0)
  const [busy, setBusy] = useState(false)
  const recordMistake = useRecordMistake()

  const matchedCount = cards.filter((c) => c.matched).length / 2
  const totalPairs = level.words.length

  const gridCols = useMemo(() => (level.words.length > 4 ? 'grid-cols-4' : 'grid-cols-3'), [level.words.length])

  function handleFlip(card: Card) {
    if (busy || card.matched || flipped.includes(card.id)) return

    const nextFlipped = [...flipped, card.id]
    setFlipped(nextFlipped)

    if (nextFlipped.length < 2) return

    setBusy(true)
    const [firstId, secondId] = nextFlipped
    const first = cards.find((c) => c.id === firstId)!
    const second = cards.find((c) => c.id === secondId)!
    const isMatch = first.wordIndex === second.wordIndex && first.kind !== second.kind

    if (isMatch) {
      playCorrectSound()
      const score = wordScore(mistakesSinceMatch)
      const updatedScores = [...wordScores, score]
      setWordScores(updatedScores)
      setMistakesSinceMatch(0)
      setCombo((c) => c + 1)

      setTimeout(() => {
        const updatedCards = cards.map((c) =>
          c.wordIndex === first.wordIndex ? { ...c, matched: true } : c,
        )
        setCards(updatedCards)
        setFlipped([])
        setBusy(false)
        if (updatedCards.every((c) => c.matched)) {
          onComplete(averageScore(updatedScores))
        }
      }, 500)
    } else {
      playIncorrectSound()
      setMistakesSinceMatch((m) => m + 1)
      setCombo(0)
      const word = level.words[first.wordIndex]
      recordMistake({ id: word.word, front: word.word, back: word.zh })
      setTimeout(() => {
        setFlipped([])
        setBusy(false)
      }, 700)
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 py-10">
      <div className="text-center">
        <p className="text-sm text-quest-text/60">
          配对 {matchedCount} / {totalPairs}
        </p>
        <h2 className="text-xl font-semibold text-quest-text">🧠 记忆翻牌</h2>
        <p className="mt-1 text-xs text-quest-text/50">翻开两张卡片，找到图案和单词的配对吧！</p>
        {combo >= 2 && (
          <p className="mt-1 animate-bounce text-sm font-bold text-quest-primary">🔥 连对 x{combo}！</p>
        )}
      </div>

      <div className={`grid ${gridCols} gap-3`}>
        {cards.map((card) => {
          const word = level.words[card.wordIndex]
          const isFaceUp = card.matched || flipped.includes(card.id)
          return (
            <button
              key={card.id}
              type="button"
              disabled={card.matched || busy}
              onClick={() => handleFlip(card)}
              className={`flex h-20 w-20 items-center justify-center rounded-xl text-2xl font-bold shadow transition sm:h-24 sm:w-24 ${
                card.matched
                  ? 'border-2 border-green-400 bg-green-100 text-green-700'
                  : isFaceUp
                    ? 'border-2 border-quest-primary bg-white text-quest-text'
                    : 'bg-quest-accent text-white hover:-translate-y-1 hover:shadow-lg active:scale-95'
              }`}
            >
              {isFaceUp ? (card.kind === 'emoji' ? word.emoji : <span className="text-base">{word.word}</span>) : '❓'}
            </button>
          )
        })}
      </div>
    </div>
  )
}
