import { useState } from 'react'
import type { Level } from '../types'
import { playCorrectSound, playIncorrectSound } from './feedback'
import { averageScore, pronunciationScore, wordScore } from './scoring'
import { isSpeechRecognitionSupported, listenForWord } from './speechRecognition'
import { useReviewStore } from '../store/reviewStore'

interface SpeakRepeatGameProps {
  level: Level
  onComplete: (score: number) => void
}

type Status = 'idle' | 'listening' | 'correct' | 'incorrect'

function speak(text: string) {
  if (typeof window === 'undefined' || !window.speechSynthesis) return
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'en-US'
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(utterance)
}

export default function SpeakRepeatGame({ level, onComplete }: SpeakRepeatGameProps) {
  const supported = isSpeechRecognitionSupported()
  const [wordIndex, setWordIndex] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [wordScores, setWordScores] = useState<number[]>([])
  const [status, setStatus] = useState<Status>('idle')
  const [heard, setHeard] = useState<string>('')
  const [matchPercent, setMatchPercent] = useState<number | null>(null)
  const recordMistake = useReviewStore((s) => s.recordMistake)

  const word = level.words[wordIndex]

  function advance(score: number) {
    const updatedScores = [...wordScores, score]
    if (wordIndex + 1 < level.words.length) {
      setWordScores(updatedScores)
      setWordIndex((i) => i + 1)
      setMistakes(0)
      setStatus('idle')
      setHeard('')
    } else {
      onComplete(averageScore(updatedScores))
    }
  }

  async function handleSpeak() {
    if (status === 'listening') return
    setStatus('listening')
    setHeard('')
    try {
      const result = await listenForWord(word.word)
      setHeard(result.transcript)
      setMatchPercent(Math.round(result.similarity * 100))
      if (result.matched) {
        playCorrectSound()
        setStatus('correct')
        setTimeout(() => advance(pronunciationScore(result.similarity, mistakes)), 900)
      } else {
        playIncorrectSound()
        setStatus('incorrect')
        setMistakes((m) => m + 1)
        recordMistake({ id: word.word, front: word.word, back: word.zh })
        setTimeout(() => setStatus('idle'), 1200)
      }
    } catch {
      setStatus('idle')
    }
  }

  // Fallback for browsers without speech recognition: self-assessment skip.
  function handleSkip() {
    advance(wordScore(mistakes + 1))
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 py-10">
      <div className="text-center">
        <p className="text-sm text-quest-text/60">
          单词 {wordIndex + 1} / {level.words.length}
        </p>
        <h2 className="text-xl font-semibold text-quest-text">🪄 语音魔法阵</h2>
      </div>

      <div className="text-center">
        <p className="text-5xl">{word.emoji}</p>
        <p className="mt-1 text-4xl font-bold text-quest-text">{word.word}</p>
        <p className="mt-1 text-quest-text/60">{word.zh}</p>
      </div>

      <button
        type="button"
        onClick={() => speak(word.word)}
        className="text-quest-secondary underline"
      >
        🔊 先听一遍
      </button>

      {supported ? (
        <>
          <button
            type="button"
            onClick={handleSpeak}
            disabled={status === 'listening'}
            className={`flex h-20 w-20 items-center justify-center rounded-full text-3xl text-white shadow transition active:scale-95 ${
              status === 'listening'
                ? 'animate-pulse bg-quest-primary'
                : 'bg-quest-primary hover:-translate-y-1 hover:shadow-lg'
            }`}
            aria-label="开始朗读"
          >
            🎤
          </button>
          <p className="h-6 text-sm">
            {status === 'listening' && <span className="text-quest-primary">正在聆听…请朗读单词</span>}
            {status === 'correct' && (
              <span className="text-green-600">发音正确！🎉 匹配度 {matchPercent}%</span>
            )}
            {status === 'incorrect' && (
              <span className="text-red-600">
                听到的是「{heard || '…'}」（匹配度 {matchPercent ?? 0}%），再试一次
              </span>
            )}
          </p>
        </>
      ) : (
        <div className="text-center">
          <p className="mb-3 text-sm text-quest-text/60">
            当前浏览器不支持语音识别，请大声跟读后点击继续
          </p>
          <button
            type="button"
            onClick={handleSkip}
            className="rounded-xl bg-quest-primary px-6 py-3 font-semibold text-white shadow"
          >
            我已跟读，继续 →
          </button>
        </div>
      )}
    </div>
  )
}
