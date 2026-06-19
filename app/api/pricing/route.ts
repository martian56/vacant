import type { NextRequest } from 'next/server'
import { getPricing } from '@/lib/pricing'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  const raw = request.nextUrl.searchParams.get('tlds') ?? ''
  const tlds = [
    ...new Set(
      raw
        .split(',')
        .map((tld) => tld.trim().toLowerCase())
        .filter((tld) => tld.length > 0),
    ),
  ].slice(0, 50)

  if (tlds.length === 0) {
    return Response.json({ pricing: {} })
  }

  try {
    const pricing = await getPricing(tlds)
    return Response.json({ pricing })
  } catch {
    console.warn('Pricing temporarily unavailable (registry rate limit or timeout)')
    return Response.json({ pricing: {} })
  }
}
