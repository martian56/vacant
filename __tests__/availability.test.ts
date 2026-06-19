import { describe, expect, it } from 'vitest'
import { normalizeDomain, tldOf, resolveAvailability } from '@/lib/availability'

describe('normalizeDomain', () => {
  it('strips protocol, www, trailing slash and lowercases', () => {
    expect(normalizeDomain('HTTPS://WWW.Example.com/')).toBe('example.com')
    expect(normalizeDomain('  Foo.IO  ')).toBe('foo.io')
  })
})

describe('tldOf', () => {
  it('returns the last label', () => {
    expect(tldOf('foo.bar.io')).toBe('io')
    expect(tldOf('example.com')).toBe('com')
  })

  it('returns empty string when there is no dot', () => {
    expect(tldOf('localhost')).toBe('')
  })
})

describe('resolveAvailability', () => {
  it('returns unknown for inputs without a tld without hitting the network', async () => {
    await expect(resolveAvailability('notadomain')).resolves.toBe('unknown')
  })
})
