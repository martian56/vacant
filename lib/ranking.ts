export type Candidate = { domain: string; rationale?: string; brandability?: number }
export type RankedDomain = { domain: string; score: number; rationale?: string }

const VOWELS = new Set(['a', 'e', 'i', 'o', 'u', 'y'])

function secondLevelLabel(domain: string): string {
  return domain.split('.')[0] ?? domain
}

function lengthScore(label: string): number {
  const length = label.length
  if (length <= 6) return 1
  if (length >= 20) return 0
  return 1 - (length - 6) / 14
}

function pronounceabilityScore(label: string): number {
  const letters = label.toLowerCase().replace(/[^a-z]/g, '')
  if (letters.length === 0) return 0

  let vowels = 0
  let run = 0
  let longestConsonantRun = 0

  for (const char of letters) {
    if (VOWELS.has(char)) {
      vowels += 1
      run = 0
    } else {
      run += 1
      longestConsonantRun = Math.max(longestConsonantRun, run)
    }
  }

  const ratio = vowels / letters.length
  const ratioScore = 1 - Math.min(1, Math.abs(ratio - 0.4) / 0.4)
  const clusterPenalty = longestConsonantRun > 3 ? (longestConsonantRun - 3) * 0.15 : 0
  return Math.max(0, ratioScore - clusterPenalty)
}

function penaltyFor(label: string): number {
  let penalty = 0
  if (label.includes('-')) penalty += 0.15
  if (/\d/.test(label)) penalty += 0.1
  return penalty
}

export function scoreDomain(candidate: Candidate): number {
  const label = secondLevelLabel(candidate.domain.toLowerCase())
  const length = lengthScore(label)
  const pronounce = pronounceabilityScore(label)
  const penalty = penaltyFor(label)

  const brandability = candidate.brandability
  const normalizedBrand = typeof brandability === 'number' ? (brandability - 1) / 4 : 0
  const raw =
    typeof brandability === 'number'
      ? 0.35 * length + 0.25 * pronounce + 0.4 * normalizedBrand
      : 0.55 * length + 0.45 * pronounce

  return Math.round(Math.max(0, Math.min(1, raw - penalty)) * 100)
}

export function rankDomains(candidates: Candidate[]): RankedDomain[] {
  return candidates
    .map((candidate) => ({
      domain: candidate.domain,
      score: scoreDomain(candidate),
      rationale: candidate.rationale,
    }))
    .sort(
      (a, b) =>
        b.score - a.score || a.domain.length - b.domain.length || a.domain.localeCompare(b.domain),
    )
}
