import { describe, expect, it } from 'vitest'
import { scoreDomain, rankDomains } from '@/lib/ranking'

describe('scoreDomain', () => {
  it('rewards short pronounceable names over long awkward ones', () => {
    expect(scoreDomain({ domain: 'lumen.com' })).toBeGreaterThan(
      scoreDomain({ domain: 'qwxstrmbkthlpr.com' }),
    )
  })

  it('penalizes hyphens and digits', () => {
    expect(scoreDomain({ domain: 'bright.com' })).toBeGreaterThan(
      scoreDomain({ domain: 'bright-1.com' }),
    )
  })

  it('lets a high brandability rating lift the score', () => {
    const base = scoreDomain({ domain: 'vexel.io' })
    const boosted = scoreDomain({ domain: 'vexel.io', brandability: 5 })
    expect(boosted).toBeGreaterThanOrEqual(base)
  })

  it('stays within 0 and 100', () => {
    const score = scoreDomain({ domain: 'a.com', brandability: 5 })
    expect(score).toBeGreaterThanOrEqual(0)
    expect(score).toBeLessThanOrEqual(100)
  })
})

describe('rankDomains', () => {
  it('sorts by descending score', () => {
    const ranked = rankDomains([
      { domain: 'qzxkptrn.com' },
      { domain: 'nova.com' },
      { domain: 'cloud-99.com' },
    ])
    expect(ranked[0]!.domain).toBe('nova.com')
    expect(ranked.map((entry) => entry.score)).toEqual(
      [...ranked.map((entry) => entry.score)].sort((a, b) => b - a),
    )
  })

  it('preserves rationale', () => {
    const ranked = rankDomains([{ domain: 'nova.com', rationale: 'bright and short' }])
    expect(ranked[0]!.rationale).toBe('bright and short')
  })
})
