import { extractPatterns, MAX_PATTERNS } from './patterns'

export type QueryValidation = { valid: boolean; error: string | null }

export function validateQuery(query: string): QueryValidation {
  if (!query.trim()) return { valid: true, error: null }

  let depth = 0
  for (const char of query) {
    if (char === '(') {
      depth += 1
    } else if (char === ')') {
      depth -= 1
      if (depth < 0) {
        return { valid: false, error: 'Found a closing ) without an opening (' }
      }
    }
  }

  if (depth !== 0) {
    return { valid: false, error: 'Found an opening ( without a closing )' }
  }

  if (/\(\s*\)/.test(query)) {
    return { valid: false, error: 'Empty (). Put something inside the parentheses' }
  }

  if (extractPatterns(query).length > MAX_PATTERNS) {
    return { valid: false, error: `Use at most ${MAX_PATTERNS} patterns` }
  }

  return { valid: true, error: null }
}
