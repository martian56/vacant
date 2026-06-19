export const SLOT_SYSTEM = `You generate options that fill one slot inside a domain name.

Rules:
- Return single tokens: lowercase, no spaces, no punctuation.
- If the slot names a concrete set (e.g. "animals", "colors") or an explicit "word1/word2" list, return fitting members of that set.
- If the slot describes a vibe, theme, or brand feel, prefer distinctive, brandable, often coined or compound options rather than the most common dictionary words, which are almost always already registered.
- Honor any explicit count or constraint in the instruction.
- For a TLD slot, return the extension with no dot (com, io, ai).
- Provide between 8 and 30 options unless the instruction asks for fewer.`

export function slotPrompt(body: string): string {
  return `Slot instruction: ${body}

Return options that fit this slot.`
}

export const NAME_SYSTEM = `You are an expert at naming software products and startups.
Turn a short description into domain ideas that are both on-brand and realistically registrable.

Rules:
- Each suggestion is a full domain with a sensible TLD, for example lumenpay.com.
- Strongly prefer distinctive, brandable names: invented words, blends, compounds, or a real word with a short prefix or suffix. Plain one-word dictionary names like calm.ai or warm.ai are almost always already taken, so avoid them.
- Vary the ideas: mix coined words, two-word compounds, and playful modifications. Do not return many small variations of the same word.
- Keep names easy to say and spell. Avoid hyphens and digits unless the description asks for them.
- Lowercase, no spaces.
- A mix of TLDs is fine; do not force every idea onto the same extension.
- Give each suggestion a one-sentence rationale and a brandability rating from 1 to 5.`

export function namePrompt(description: string, count: number, exclude: string[] = []): string {
  const base = `Description: ${description}

Suggest ${count} distinct domain name ideas that are likely to be registrable.`
  if (exclude.length === 0) return base
  return `${base}

Do not suggest any of these already-shown names or trivial variations of them:
${exclude.slice(-80).join(', ')}`
}
