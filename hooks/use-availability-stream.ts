'use client'

import { useEffect, useState } from 'react'
import type { AvailabilityState } from '@/lib/types'

type StatusMap = Record<string, AvailabilityState>

function parseEvent(line: string): { domain: string; status: AvailabilityState } | null {
  try {
    return JSON.parse(line) as { domain: string; status: AvailabilityState }
  } catch {
    return null
  }
}

export function useAvailabilityStream(domains: string[]): StatusMap {
  const [statuses, setStatuses] = useState<StatusMap>({})

  useEffect(() => {
    const controller = new AbortController()

    const run = async () => {
      if (domains.length === 0) {
        setStatuses({})
        return
      }

      setStatuses((prev) => {
        const next: StatusMap = {}
        for (const domain of domains) next[domain] = prev[domain] ?? 'checking'
        return next
      })

      const response = await fetch('/api/availability', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domains }),
        signal: controller.signal,
      })
      if (!response.body) return

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      for (;;) {
        const { done, value } = await reader.read()
        if (done) break
        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() ?? ''
        for (const line of lines) {
          if (!line.trim()) continue
          const event = parseEvent(line)
          if (event) {
            setStatuses((prev) => ({ ...prev, [event.domain]: event.status }))
          }
        }
      }
    }

    run().catch(() => undefined)
    return () => controller.abort()
  }, [domains])

  return statuses
}
