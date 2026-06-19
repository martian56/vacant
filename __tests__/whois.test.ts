import { describe, expect, it } from 'vitest'
import { interpretWhois } from '@/lib/availability/whois'

describe('interpretWhois', () => {
  it('treats explicit no-match responses as available', () => {
    expect(interpretWhois('No match for "EXAMPLE-XYZ.COM".')).toBe('available')
    expect(interpretWhois('Domain not found.')).toBe('available')
    expect(interpretWhois('Status: AVAILABLE')).toBe('available')
  })

  it('treats registration records as taken', () => {
    const record = [
      'Domain Name: EXAMPLE.COM',
      'Registrar: Example Registrar, LLC',
      'Creation Date: 1997-09-15T04:00:00Z',
      'Name Server: NS1.EXAMPLE.COM',
    ].join('\n')
    expect(interpretWhois(record)).toBe('taken')
  })

  it('defaults to taken when the response is ambiguous', () => {
    expect(interpretWhois('some unexpected registry banner text')).toBe('taken')
  })

  it('prefers availability markers over incidental registration words', () => {
    const record = 'No match for DOMAIN.\nThis registrar disclaimer mentions registrant data.'
    expect(interpretWhois(record)).toBe('available')
  })
})
