import { afterEach, describe, expect, it, vi } from 'vitest'
import { TtlCache } from '@/lib/availability/cache'

describe('TtlCache', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('stores and returns values', () => {
    const cache = new TtlCache<string, number>(10, 1000)
    cache.set('a', 1)
    expect(cache.get('a')).toBe(1)
    expect(cache.has('a')).toBe(true)
    expect(cache.get('missing')).toBeUndefined()
  })

  it('expires entries after the ttl', () => {
    vi.useFakeTimers()
    const cache = new TtlCache<string, string>(10, 1000)
    cache.set('a', 'x')
    vi.advanceTimersByTime(999)
    expect(cache.get('a')).toBe('x')
    vi.advanceTimersByTime(2)
    expect(cache.get('a')).toBeUndefined()
  })

  it('evicts the least recently used entry past capacity', () => {
    const cache = new TtlCache<string, number>(2, 10000)
    cache.set('a', 1)
    cache.set('b', 2)
    cache.get('a')
    cache.set('c', 3)
    expect(cache.has('b')).toBe(false)
    expect(cache.get('a')).toBe(1)
    expect(cache.get('c')).toBe(3)
    expect(cache.size).toBe(2)
  })
})
