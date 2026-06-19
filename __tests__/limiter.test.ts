import { describe, expect, it } from 'vitest'
import { createLimiter } from '@/lib/availability/limiter'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

describe('createLimiter', () => {
  it('never exceeds the concurrency limit', async () => {
    const limiter = createLimiter(3)
    let active = 0
    let peak = 0

    const task = async () => {
      active += 1
      peak = Math.max(peak, active)
      await delay(5)
      active -= 1
      return true
    }

    const results = await Promise.all(Array.from({ length: 12 }, () => limiter(task)))

    expect(results).toHaveLength(12)
    expect(peak).toBeLessThanOrEqual(3)
  })

  it('propagates task rejections', async () => {
    const limiter = createLimiter(2)
    await expect(limiter(async () => Promise.reject(new Error('boom')))).rejects.toThrow('boom')
  })
})
