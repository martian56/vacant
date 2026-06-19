import type { RankedDomain } from './ranking'

export type AvailabilityState = 'checking' | 'available' | 'taken' | 'unknown'
export type SuggestMode = 'nl' | 'pattern'
export type SuggestResponse = { mode: SuggestMode; domains: RankedDomain[] }

export function tldOf(domain: string): string {
  const parts = domain.split('.')
  return parts.length > 1 ? (parts[parts.length - 1] ?? '') : ''
}
