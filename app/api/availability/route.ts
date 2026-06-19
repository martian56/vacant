import type { NextRequest } from 'next/server'
import { z } from 'zod'
import { resolveAvailability } from '@/lib/availability'
import { createLimiter } from '@/lib/availability/limiter'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const MAX_CONCURRENT = 12

const bodySchema = z.object({
  domains: z.array(z.string().min(1)).min(1).max(200),
})

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null)
  const parsed = bodySchema.safeParse(body)
  if (!parsed.success) {
    return Response.json({ error: 'Expected { domains: string[] }' }, { status: 400 })
  }

  const domains = [...new Set(parsed.data.domains.map((domain) => domain.toLowerCase()))]
  const limiter = createLimiter(MAX_CONCURRENT)
  const encoder = new TextEncoder()

  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      let remaining = domains.length

      const emit = (domain: string, status: string) => {
        controller.enqueue(encoder.encode(`${JSON.stringify({ domain, status })}\n`))
      }

      const finish = () => {
        remaining -= 1
        if (remaining === 0) controller.close()
      }

      for (const domain of domains) {
        limiter(() => resolveAvailability(domain))
          .then((status) => emit(domain, status))
          .catch(() => emit(domain, 'unknown'))
          .finally(finish)
      }
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'application/x-ndjson; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  })
}
