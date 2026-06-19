import { describe, expect, it } from 'vitest'
import { validateQuery } from '@/lib/validate-query'

describe('validateQuery', () => {
  it('accepts plain natural-language queries', () => {
    expect(validateQuery('a calm fintech brand, short')).toEqual({ valid: true, error: null })
  })

  it('accepts an empty query', () => {
    expect(validateQuery('')).toEqual({ valid: true, error: null })
  })

  it('accepts balanced patterns', () => {
    expect(validateQuery('(animals)app.(com/io)')).toEqual({ valid: true, error: null })
  })

  it('rejects unmatched opening parenthesis', () => {
    expect(validateQuery('(animals').valid).toBe(false)
  })

  it('rejects unmatched closing parenthesis', () => {
    expect(validateQuery('animals)').valid).toBe(false)
  })

  it('rejects empty patterns', () => {
    expect(validateQuery('foo()bar').valid).toBe(false)
  })

  it('rejects more than four patterns', () => {
    expect(validateQuery('(a)(b)(c)(d)(e)').valid).toBe(false)
  })
})
