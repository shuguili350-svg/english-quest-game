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

export interface ListenResult {
  transcript: string
  matched: boolean
}

/** Listens once and resolves with whether the spoken word matched the target. */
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
      const matched = normalizeTranscript(transcript) === normalizeTranscript(target)
      resolve({ transcript, matched })
    }
    recognition.onerror = (event) => {
      settled = true
      reject(new Error(`SpeechRecognition error: ${(event as Event).type}`))
    }
    recognition.onend = () => {
      if (!settled) resolve({ transcript: '', matched: false })
    }

    recognition.start()
  })
}
