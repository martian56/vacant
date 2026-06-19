export const DEFAULT_MODEL = process.env.OPENROUTER_MODEL?.trim() || 'google/gemini-3.5-flash'

export function hasOpenRouterKey(): boolean {
  return Boolean(process.env.OPENROUTER_API_KEY?.trim())
}

export function modelDisplayName(modelId: string = DEFAULT_MODEL): string {
  const slug = modelId.split('/').pop() ?? modelId
  return slug
    .split('-')
    .map((part) => (/^\d/.test(part) ? part : part.charAt(0).toUpperCase() + part.slice(1)))
    .join(' ')
}
