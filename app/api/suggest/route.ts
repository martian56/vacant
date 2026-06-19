import type { NextRequest } from 'next/server'
import { z } from 'zod'
import validator from 'validator'
import {
  extractPatterns,
  buildPermutations,
  MAX_PATTERNS,
  type ExtractedPattern,
} from '@/lib/patterns'
import { generateSlotOptions, generateNamedCandidates } from '@/lib/ai/generate'
import { rankDomains } from '@/lib/ranking'
import { hasOpenRouterKey } from '@/lib/config'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const NL_COUNT = 40

const bodySchema = z.object({
  query: z.string().min(1).max(200),
  exclude: z.array(z.string()).max(1000).optional(),
})

function isValidDomain(domain: string): boolean {
  return validator.isFQDN(domain, { require_tld: true })
}

function dedupeLower(domains: string[]): string[] {
  const seen = new Set<string>()
  const result: string[] = []
  for (const domain of domains) {
    const lower = domain.toLowerCase()
    if (!seen.has(lower)) {
      seen.add(lower)
      result.push(lower)
    }
  }
  return result
}

async function suggestFromDescription(description: string, exclude: Set<string>) {
  const candidates = await generateNamedCandidates(description, NL_COUNT, [...exclude])
  const valid = candidates.filter(
    (candidate) => isValidDomain(candidate.domain) && !exclude.has(candidate.domain),
  )
  return { mode: 'nl' as const, domains: rankDomains(valid) }
}

async function suggestFromPatterns(
  query: string,
  patterns: ExtractedPattern[],
  exclude: Set<string>,
) {
  const optionLists = await Promise.all(
    patterns.map((pattern) => generateSlotOptions(pattern.body)),
  )

  const optionsByIndex: Record<number, string[]> = {}
  optionLists.forEach((options, index) => {
    if (options.length > 0) optionsByIndex[index] = options
  })

  const permutations = dedupeLower(buildPermutations(query, optionsByIndex))
    .filter(isValidDomain)
    .filter((domain) => !exclude.has(domain))
  return {
    mode: 'pattern' as const,
    domains: rankDomains(permutations.map((domain) => ({ domain }))),
  }
}

export async function POST(request: NextRequest) {
  if (!hasOpenRouterKey()) {
    return Response.json({ error: 'OPENROUTER_API_KEY is not configured' }, { status: 503 })
  }

  const body = await request.json().catch(() => null)
  const parsed = bodySchema.safeParse(body)
  if (!parsed.success) {
    return Response.json({ error: 'Expected { query: string }' }, { status: 400 })
  }

  const query = parsed.data.query.trim()
  const exclude = new Set((parsed.data.exclude ?? []).map((domain) => domain.toLowerCase()))
  const patterns = extractPatterns(query)

  if (patterns.length > MAX_PATTERNS) {
    return Response.json({ error: `Use at most ${MAX_PATTERNS} patterns.` }, { status: 400 })
  }

  try {
    const result =
      patterns.length === 0
        ? await suggestFromDescription(query, exclude)
        : await suggestFromPatterns(query, patterns, exclude)
    return Response.json(result)
  } catch (error) {
    console.error('suggest failed', error)
    return Response.json({ error: 'Failed to generate suggestions' }, { status: 502 })
  }
}
