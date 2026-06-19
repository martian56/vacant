import { describe, expect, it } from 'vitest'
import { getRdapUrl } from '@/lib/availability/rdap'

describe('getRdapUrl', () => {
  it('resolves well-known gTLDs to an rdap endpoint', () => {
    expect(getRdapUrl('com')).toContain('rdap')
    expect(getRdapUrl('com')?.startsWith('http')).toBe(true)
    expect(getRdapUrl('org')).toContain('rdap')
  })

  it('returns null for an unknown tld', () => {
    expect(getRdapUrl('definitelynotarealtld')).toBeNull()
  })

  it('strips trailing slashes from the endpoint', () => {
    const url = getRdapUrl('com')
    expect(url?.endsWith('/')).toBe(false)
  })
})
