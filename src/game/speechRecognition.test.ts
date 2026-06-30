import { describe, expect, it } from 'vitest'
import { levenshtein, normalizeTranscript, similarity } from './speechRecognition'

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

describe('levenshtein', () => {
  it('is 0 for identical strings', () => {
    expect(levenshtein('cat', 'cat')).toBe(0)
  })

  it('counts single-character edits', () => {
    expect(levenshtein('cat', 'cap')).toBe(1)
    expect(levenshtein('cat', 'cats')).toBe(1)
    expect(levenshtein('cat', 'at')).toBe(1)
  })

  it('handles empty strings', () => {
    expect(levenshtein('', 'cat')).toBe(3)
    expect(levenshtein('', '')).toBe(0)
  })
})

describe('similarity', () => {
  it('is 1 for identical strings', () => {
    expect(similarity('cat', 'cat')).toBe(1)
  })

  it('is 1 for two empty strings', () => {
    expect(similarity('', '')).toBe(1)
  })

  it('is lower for more different strings', () => {
    expect(similarity('cat', 'cap')).toBeGreaterThan(similarity('cat', 'dog'))
  })

  it('is 0 for completely different strings of equal length', () => {
    expect(similarity('abc', 'xyz')).toBe(0)
  })
})
