import { describe, expect, it } from 'vitest'
import { porkbunUrl, namecheapUrl, REGISTRARS } from '@/lib/registrars'

describe('registrar urls', () => {
  it('encodes the domain into search urls', () => {
    expect(porkbunUrl('nova.com')).toBe('https://porkbun.com/checkout/search?q=nova.com')
    expect(namecheapUrl('nova.com')).toContain('domain=nova.com')
  })

  it('does not embed affiliate parameters', () => {
    const urls = REGISTRARS.map((registrar) => registrar.buildUrl('nova.com'))
    for (const url of urls) {
      expect(url).not.toMatch(/aff|sid|qksrv|cjevent|partner/i)
    }
  })
})
