import { describe, expect, it } from 'vitest'
import {
  extractPatterns,
  isSlashPattern,
  slashOptions,
  cartesianProduct,
  capOptions,
  buildPermutations,
} from '@/lib/patterns'

describe('extractPatterns', () => {
  it('extracts non-empty patterns with positions', () => {
    const patterns = extractPatterns('(action)myapp.(com/io)')
    expect(patterns.map((pattern) => pattern.body)).toEqual(['action', 'com/io'])
  })

  it('ignores empty patterns', () => {
    expect(extractPatterns('foo()bar')).toEqual([])
  })
})

describe('slash patterns', () => {
  it('detects pure slash patterns', () => {
    expect(isSlashPattern('com/io')).toBe(true)
    expect(isSlashPattern('get/use/try')).toBe(true)
    expect(isSlashPattern('two animals')).toBe(false)
    expect(isSlashPattern('a/b c')).toBe(false)
  })

  it('splits slash options', () => {
    expect(slashOptions('com/io/ai')).toEqual(['com', 'io', 'ai'])
  })
})

describe('cartesianProduct', () => {
  it('produces every combination', () => {
    expect(
      cartesianProduct([
        ['a', 'b'],
        ['1', '2'],
      ]),
    ).toEqual([
      ['a', '1'],
      ['a', '2'],
      ['b', '1'],
      ['b', '2'],
    ])
  })
})

describe('capOptions', () => {
  it('caps each list so the product stays under the limit', () => {
    const lists = [
      Array.from({ length: 100 }, (_, i) => `a${i}`),
      Array.from({ length: 100 }, (_, i) => `b${i}`),
    ]
    const capped = capOptions(lists, 100)
    expect(capped[0]!.length).toBe(10)
    expect(capped[1]!.length).toBe(10)
  })

  it('leaves small lists untouched', () => {
    const lists = [['a', 'b'], ['c']]
    expect(capOptions(lists, 5000)).toEqual(lists)
  })
})

describe('buildPermutations', () => {
  it('splices options into the query at pattern positions', () => {
    const result = buildPermutations('(x)app.(tld)', { 0: ['fire', 'sky'], 1: ['com', 'io'] })
    expect(result.sort()).toEqual(['fireapp.com', 'fireapp.io', 'skyapp.com', 'skyapp.io'].sort())
  })

  it('returns the literal query when there are no patterns', () => {
    expect(buildPermutations('example.com', {})).toEqual(['example.com'])
  })

  it('returns nothing when a pattern has no options', () => {
    expect(buildPermutations('(x).com', {})).toEqual([])
  })
})
