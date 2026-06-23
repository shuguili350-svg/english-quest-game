import { describe, expect, it } from 'vitest'
import { normalizeTranscript } from './speechRecognition'

describe('normalizeTranscript', () => {
  it('lowercases and strips non-letters', () => {
    expect(normalizeTranscript('Cat')).toBe('cat')
    expect(normalizeTranscript('  dog! ')).toBe('dog')
    expect(normalizeTranscript('A-B-C')).toBe('abc')
  })

  it('lets matching words compare equal after normalisation', () => {
    expect(normalizeTranscript('Bird.')).toBe(normalizeTranscript('bird'))
  })

  it('keeps different words distinct', () => {
    expect(normalizeTranscript('cat')).not.toBe(normalizeTranscript('cap'))
  })
})
