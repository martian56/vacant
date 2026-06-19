import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { modelDisplayName, hasOpenRouterKey } from '@/lib/config'

describe('modelDisplayName', () => {
  it('prettifies an openrouter model id', () => {
    expect(modelDisplayName('google/gemini-3.5-flash')).toBe('Gemini 3.5 Flash')
    expect(modelDisplayName('anthropic/claude-sonnet')).toBe('Claude Sonnet')
  })
})

describe('hasOpenRouterKey', () => {
  const original = process.env.OPENROUTER_API_KEY

  beforeEach(() => {
    delete process.env.OPENROUTER_API_KEY
  })

  afterEach(() => {
    if (original === undefined) delete process.env.OPENROUTER_API_KEY
    else process.env.OPENROUTER_API_KEY = original
  })

  it('is false when the key is missing or blank', () => {
    expect(hasOpenRouterKey()).toBe(false)
    process.env.OPENROUTER_API_KEY = '   '
    expect(hasOpenRouterKey()).toBe(false)
  })

  it('is true when a key is set', () => {
    process.env.OPENROUTER_API_KEY = 'sk-test'
    expect(hasOpenRouterKey()).toBe(true)
  })
})
