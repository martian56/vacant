import type { SuggestResponse } from './types'

export async function fetchSuggestions(
  query: string,
  exclude: string[],
  signal?: AbortSignal,
): Promise<SuggestResponse> {
  const response = await fetch('/api/suggest', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, exclude }),
    signal,
  })

  const json = (await response.json().catch(() => null)) as
    | (SuggestResponse & { error?: string })
    | null
  if (!response.ok || !json) {
    throw new Error(json?.error ?? 'Failed to generate suggestions')
  }
  return json
}
