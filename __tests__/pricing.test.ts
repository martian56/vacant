import { describe, expect, it } from 'vitest'
import { parsePricing, formatPrice } from '@/lib/pricing'

describe('parsePricing', () => {
  it('parses the porkbun pricing map into numbers', () => {
    const parsed = parsePricing({
      status: 'SUCCESS',
      pricing: {
        com: { registration: '9.68', renewal: '9.68', transfer: '9.68' },
        IO: { registration: '34.00', renewal: '34.00' },
      },
    })
    expect(parsed.com).toEqual({ registration: 9.68, renewal: 9.68, currency: 'USD' })
    expect(parsed.io!.registration).toBe(34)
  })

  it('returns null for missing or invalid values', () => {
    const parsed = parsePricing({ pricing: { ai: { renewal: 'n/a' } } })
    expect(parsed.ai).toEqual({ registration: null, renewal: null, currency: 'USD' })
  })

  it('handles an empty response', () => {
    expect(parsePricing({})).toEqual({})
  })
})

describe('formatPrice', () => {
  it('formats a yearly price', () => {
    expect(formatPrice(9.68)).toBe('$9.68/yr')
    expect(formatPrice(34)).toBe('$34.00/yr')
  })

  it('returns null when there is no price', () => {
    expect(formatPrice(null)).toBeNull()
  })
})
