export type ExtractedPattern = { body: string; start: number; end: number }

const PATTERN_REGEX = /\(([^()]*)\)/g
const SLASH_REGEX = /^[a-z0-9]+(?:\/[a-z0-9]+)+$/i

export const MAX_PATTERNS = 4
export const MAX_PERMUTATIONS = 5000

export function extractPatterns(input: string): ExtractedPattern[] {
  const patterns: ExtractedPattern[] = []
  for (const match of input.matchAll(PATTERN_REGEX)) {
    const body = match[1] ?? ''
    if (body.trim().length === 0) continue
    const start = match.index ?? 0
    patterns.push({ body, start, end: start + match[0].length })
  }
  return patterns
}

export function isSlashPattern(body: string): boolean {
  return SLASH_REGEX.test(body.trim())
}

export function slashOptions(body: string): string[] {
  return body
    .split('/')
    .map((option) => option.trim())
    .filter((option) => option.length > 0)
}

export function cartesianProduct<T>(arrays: T[][]): T[][] {
  return arrays.reduce<T[][]>(
    (acc, current) => {
      const next: T[][] = []
      for (const prefix of acc) {
        for (const item of current) {
          next.push([...prefix, item])
        }
      }
      return next
    },
    [[]],
  )
}

export function capOptions(optionLists: string[][], limit: number = MAX_PERMUTATIONS): string[][] {
  if (optionLists.length === 0) return optionLists
  const perListCap = Math.max(1, Math.floor(limit ** (1 / optionLists.length)))
  return optionLists.map((list) => (list.length > perListCap ? list.slice(0, perListCap) : list))
}

export function buildPermutations(
  query: string,
  optionsByIndex: Record<number, string[]>,
  limit: number = MAX_PERMUTATIONS,
): string[] {
  const patterns = extractPatterns(query)
  if (patterns.length === 0) return [query]

  const lists: string[][] = []
  for (let index = 0; index < patterns.length; index += 1) {
    const options = optionsByIndex[index]
    if (!options || options.length === 0) return []
    lists.push(options)
  }

  return cartesianProduct(capOptions(lists, limit)).map((combo) =>
    applyCombo(query, patterns, combo),
  )
}

function applyCombo(query: string, patterns: ExtractedPattern[], combo: string[]): string {
  let result = query
  let offset = 0
  patterns.forEach((pattern, index) => {
    const replacement = combo[index] ?? ''
    const start = pattern.start + offset
    const end = pattern.end + offset
    result = result.slice(0, start) + replacement + result.slice(end)
    offset += replacement.length - (end - start)
  })
  return result
}
