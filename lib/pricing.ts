import { TtlCache } from './availability/cache'

type PorkbunPrice = { registration?: string; renewal?: string; transfer?: string }
type PorkbunResponse = { status?: string; pricing?: Record<string, PorkbunPrice> }

export type TldPricing = { registration: number | null; renewal: number | null; currency: string }

const PRICING_URL = 'https://api.porkbun.com/api/json/v3/pricing/get'
const CACHE_KEY = 'all'
const TWELVE_HOURS_MS = 12 * 60 * 60 * 1000

const cache = new TtlCache<string, Record<string, TldPricing>>(1, TWELVE_HOURS_MS)

function toNumber(value: string | undefined): number | null {
  if (!value) return null
  const parsed = Number.parseFloat(value)
  return Number.isFinite(parsed) ? parsed : null
}

export function parsePricing(raw: PorkbunResponse): Record<string, TldPricing> {
  const result: Record<string, TldPricing> = {}
  for (const [tld, price] of Object.entries(raw.pricing ?? {})) {
    result[tld.toLowerCase()] = {
      registration: toNumber(price.registration),
      renewal: toNumber(price.renewal),
      currency: 'USD',
    }
  }
  return result
}

export function formatPrice(value: number | null, currency = 'USD'): string | null {
  if (value === null) return null
  const formatted = new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(value)
  return `${formatted}/yr`
}

let inFlight: Promise<Record<string, TldPricing>> | null = null
let cooldownUntil = 0
const NEGATIVE_COOLDOWN_MS = 2 * 60 * 1000

async function fetchAll(): Promise<Record<string, TldPricing>> {
  const response = await fetch(PRICING_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{}',
    signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) throw new Error(`Porkbun pricing request failed (${response.status})`)

  const parsed = parsePricing((await response.json()) as PorkbunResponse)
  cache.set(CACHE_KEY, parsed)
  return parsed
}

async function loadAll(): Promise<Record<string, TldPricing>> {
  const cached = cache.get(CACHE_KEY)
  if (cached) return cached
  if (Date.now() < cooldownUntil) return {}

  if (!inFlight) {
    inFlight = fetchAll()
      .catch((error) => {
        cooldownUntil = Date.now() + NEGATIVE_COOLDOWN_MS
        throw error
      })
      .finally(() => {
        inFlight = null
      })
  }
  return inFlight
}

export async function getPricing(tlds: string[]): Promise<Record<string, TldPricing>> {
  const all = await loadAll()
  const result: Record<string, TldPricing> = {}
  for (const tld of tlds) {
    const entry = all[tld.toLowerCase()]
    if (entry) result[tld.toLowerCase()] = entry
  }
  return result
}
