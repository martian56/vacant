import { createOpenRouter } from '@openrouter/ai-sdk-provider'
import { DEFAULT_MODEL } from '@/lib/config'

export function getModel() {
  const openrouter = createOpenRouter({ apiKey: process.env.OPENROUTER_API_KEY })
  return openrouter(DEFAULT_MODEL)
}
