import { describe, expect, it } from 'vitest'
import type { GameMode, LevelResult } from '../types'
import { buildSkillRadar, buildTrajectory, modeToSkill } from './analytics'

function result(levelId: string, score: number, passed = true): LevelResult {
  return { levelId, score, stars: 3, passed }
}

describe('modeToSkill', () => {
  it('maps modes to skills', () => {
    expect(modeToSkill('listening')).toBe('听')
    expect(modeToSkill('pronunciation')).toBe('说')
    expect(modeToSkill('grammar')).toBe('读')
    expect(modeToSkill('spelling')).toBe('写')
    expect(modeToSkill(undefined)).toBe('写')
  })
})

describe('buildTrajectory', () => {
  it('returns passed levels in the given order', () => {
    const results = {
      b: result('b', 80),
      a: result('a', 90),
      c: result('c', 50, false),
    }
    const traj = buildTrajectory(results, ['a', 'b', 'c'])
    expect(traj.map((p) => p.levelId)).toEqual(['a', 'b'])
    expect(traj.map((p) => p.score)).toEqual([90, 80])
  })
})

describe('buildSkillRadar', () => {
  it('averages scores per skill dimension', () => {
    const results = {
      l1: result('l1', 80),
      l2: result('l2', 100),
      g1: result('g1', 70),
    }
    const modes: Record<string, GameMode> = {
      l1: 'listening',
      l2: 'listening',
      g1: 'grammar',
    }
    const radar = buildSkillRadar(results, (id) => modes[id])
    expect(radar.听).toBe(90)
    expect(radar.读).toBe(70)
    expect(radar.说).toBe(0)
  })
})
