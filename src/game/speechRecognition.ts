// Minimal typings + helper for the Web Speech Recognition API.
// Browser support is limited (Chrome/Edge expose webkitSpeechRecognition).

interface SpeechRecognitionAlternative {
  transcript: string
  confidence: number
}

interface SpeechRecognitionResult {
  0: SpeechRecognitionAlternative
  length: number
}

interface SpeechRecognitionResultList {
  0: SpeechRecognitionResult
  length: number
}

interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList
}

interface SpeechRecognitionLike {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  onresult: ((event: SpeechRecognitionEvent) => void) | null
  onerror: ((event: Event) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike

function getRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor
    webkitSpeechRecognition?: SpeechRecognitionCtor
  }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null
}

export function isSpeechRecognitionSupported(): boolean {
  return getRecognitionCtor() !== null
}

/** Normalises a transcript for comparison: lowercase, letters only. */
export function normalizeTranscript(text: string): string {
  return text.toLowerCase().replace(/[^a-z]/g, '')
}

/** Levenshtein edit distance between two strings. */
export function levenshtein(a: string, b: string): number {
  const rows = a.length + 1
  const cols = b.length + 1
  const dp: number[][] = Array.from({ length: rows }, () => new Array(cols).fill(0))
  for (let i = 0; i < rows; i++) dp[i][0] = i
  for (let j = 0; j < cols; j++) dp[0][j] = j
  for (let i = 1; i < rows; i++) {
    for (let j = 1; j < cols; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost)
    }
  }
  return dp[rows - 1][cols - 1]
}

/** Similarity in [0, 1]; 1 means identical, based on normalised edit distance. */
export function similarity(a: string, b: string): number {
  if (a.length === 0 && b.length === 0) return 1
  const distance = levenshtein(a, b)
  return 1 - distance / Math.max(a.length, b.length)
}

/** A spoken attempt counts as correct once it's at least this similar to the target. */
export const PRONUNCIATION_MATCH_THRESHOLD = 0.75

export interface ListenResult {
  transcript: string
  matched: boolean
  /** How close the transcript was to the target, in [0, 1]. */
  similarity: number
}

/** Listens once and resolves with how closely the spoken word matched the target. */
export function listenForWord(target: string): Promise<ListenResult> {
  return new Promise((resolve, reject) => {
    const Ctor = getRecognitionCtor()
    if (!Ctor) {
      reject(new Error('SpeechRecognition not supported'))
      return
    }

    const recognition = new Ctor()
    recognition.lang = 'en-US'
    recognition.interimResults = false
    recognition.maxAlternatives = 1

    let settled = false

    recognition.onresult = (event) => {
      settled = true
      const transcript = event.results[0][0].transcript
      const score = similarity(normalizeTranscript(transcript), normalizeTranscript(target))
      resolve({ transcript, matched: score >= PRONUNCIATION_MATCH_THRESHOLD, similarity: score })
    }
    recognition.onerror = (event) => {
      settled = true
      reject(new Error(`SpeechRecognition error: ${(event as Event).type}`))
    }
    recognition.onend = () => {
      if (!settled) resolve({ transcript: '', matched: false, similarity: 0 })
    }

    recognition.start()
  })
}
