import { getRdapUrl, checkRdap } from './rdap'
import { checkDns } from './dns'
import { checkWhois } from './whois'
import { checkDomainr } from './domainr'
import { TtlCache } from './cache'

export type DomainStatus = 'available' | 'taken' | 'unknown'

const SIX_HOURS_MS = 6 * 60 * 60 * 1000
const cache = new TtlCache<string, DomainStatus>(5000, SIX_HOURS_MS)

export function normalizeDomain(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/+$/, '')
}

export function tldOf(domain: string): string {
  const parts = domain.split('.')
  return parts.length > 1 ? (parts[parts.length - 1] ?? '') : ''
}

async function attempt<T>(task: () => Promise<T>): Promise<T | null> {
  try {
    return await task()
  } catch {
    return null
  }
}

async function runCascade(domain: string): Promise<DomainStatus> {
  const rdapUrl = getRdapUrl(tldOf(domain))
  if (rdapUrl) {
    const rdap = await attempt(() => checkRdap(domain, rdapUrl))
    if (rdap) return rdap
  }

  const dns = await attempt(() => checkDns(domain))
  if (dns === 'taken') return 'taken'

  const whois = await attempt(() => checkWhois(domain))
  if (whois) return whois

  const domainr = await checkDomainr(domain)
  if (domainr) return domainr

  return 'unknown'
}

export async function resolveAvailability(input: string): Promise<DomainStatus> {
  const domain = normalizeDomain(input)
  if (!domain.includes('.')) return 'unknown'

  const cached = cache.get(domain)
  if (cached) return cached

  const status = await runCascade(domain)
  if (status !== 'unknown') cache.set(domain, status)
  return status
}
