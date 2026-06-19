'use client'

import { useEffect, useMemo, useState } from 'react'
import { formatPrice, type TldPricing } from '@/lib/pricing'
import { tldOf } from '@/lib/types'

export function usePricing(domains: string[]): Record<string, string | null> {
  const [tldPrices, setTldPrices] = useState<Record<string, string | null>>({})

  const tldKey = useMemo(
    () => [...new Set(domains.map(tldOf).filter((tld) => tld.length > 0))].sort().join(','),
    [domains],
  )

  useEffect(() => {
    if (tldKey.length === 0) return

    const controller = new AbortController()

    fetch(`/api/pricing?tlds=${tldKey}`, { signal: controller.signal })
      .then((response) => response.json() as Promise<{ pricing: Record<string, TldPricing> }>)
      .then((json) => {
        if (controller.signal.aborted) return
        setTldPrices((prev) => {
          const next = { ...prev }
          for (const [tld, entry] of Object.entries(json.pricing)) {
            next[tld] = formatPrice(entry.registration, entry.currency)
          }
          return next
        })
      })
      .catch(() => undefined)

    return () => controller.abort()
  }, [tldKey])

  return useMemo(() => {
    const prices: Record<string, string | null> = {}
    for (const domain of domains) {
      prices[domain] = tldPrices[tldOf(domain)] ?? null
    }
    return prices
  }, [domains, tldPrices])
}
