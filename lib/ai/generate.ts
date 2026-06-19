import { generateObject } from 'ai'
import { getModel } from './client'
import { slotOptionsSchema, namedCandidatesSchema } from './schema'
import { SLOT_SYSTEM, slotPrompt, NAME_SYSTEM, namePrompt } from './prompts'
import { isSlashPattern, slashOptions } from '@/lib/patterns'
import type { Candidate } from '@/lib/ranking'

const MAX_OUTPUT_TOKENS = 4096
const MAX_SLOT_OPTIONS = 30

function cleanWord(word: string): string {
  return word.trim().toLowerCase()
}

export async function generateSlotOptions(body: string): Promise<string[]> {
  if (isSlashPattern(body)) {
    return slashOptions(body).map(cleanWord)
  }

  const { object } = await generateObject({
    model: getModel(),
    schema: slotOptionsSchema,
    system: SLOT_SYSTEM,
    prompt: slotPrompt(body),
    temperature: 0.8,
    maxOutputTokens: MAX_OUTPUT_TOKENS,
  })

  return object.options
    .map(cleanWord)
    .filter((option) => option.length > 0 && !option.includes(' '))
    .slice(0, MAX_SLOT_OPTIONS)
}

export async function generateNamedCandidates(
  description: string,
  count: number,
  exclude: string[] = [],
): Promise<Candidate[]> {
  const { object } = await generateObject({
    model: getModel(),
    schema: namedCandidatesSchema,
    system: NAME_SYSTEM,
    prompt: namePrompt(description, count, exclude),
    temperature: 0.9,
    maxOutputTokens: MAX_OUTPUT_TOKENS,
  })

  return object.candidates.map((candidate) => ({
    domain: candidate.domain.trim().toLowerCase(),
    rationale: candidate.rationale,
    brandability: candidate.brandability,
  }))
}
