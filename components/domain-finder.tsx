'use client'

import { useCallback, useMemo, useState } from 'react'
import { useQueryState } from 'nuqs'
import { useSuggest } from '@/hooks/use-suggest'
import { useAvailabilityStream } from '@/hooks/use-availability-stream'
import { usePricing } from '@/hooks/use-pricing'
import { useFavorites } from '@/hooks/use-favorites'
import { useHistory } from '@/hooks/use-history'
import { validateQuery } from '@/lib/validate-query'
import { fetchSuggestions } from '@/lib/suggest-client'
import type { RankedDomain } from '@/lib/ranking'
import { SearchInput } from './search-input'
import { ExampleChips } from './example-chips'
import { HistoryMenu } from './history-menu'
import { Favorites } from './favorites'
import { ResultsList } from './results-list'
import { HowItWorks } from './how-it-works'

const EXAMPLES = [
  '(two cybersecurity terms).ai',
  'a calm fintech brand, short and warm',
  'get(action word)app.(com/io)',
]

function SuggestSkeleton() {
  return (
    <div className="space-y-1.5" aria-hidden>
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="h-12 rounded-lg bg-black/[0.04]" />
      ))}
    </div>
  )
}

export function DomainFinder() {
  const [query, setQuery] = useQueryState('q', { defaultValue: '' })

  const { favorites, toggle, remove } = useFavorites()
  const { history, push, clear } = useHistory()

  const [submitted, setSubmitted] = useState(() => {
    const initial = query.trim()
    return initial && validateQuery(initial).valid ? initial : ''
  })

  const liveValidation = useMemo(() => validateQuery(query), [query])

  const { data, isLoading, error } = useSuggest(submitted, submitted.length > 0)

  const [extra, setExtra] = useState<RankedDomain[]>([])
  const [exhausted, setExhausted] = useState(false)
  const [loadingMore, setLoadingMore] = useState(false)
  const [batchQuery, setBatchQuery] = useState(submitted)

  if (batchQuery !== submitted) {
    setBatchQuery(submitted)
    setExtra([])
    setExhausted(false)
  }

  const candidates = useMemo(() => {
    const seen = new Set<string>()
    const result: RankedDomain[] = []
    for (const entry of [...(data?.domains ?? []), ...extra]) {
      if (!seen.has(entry.domain)) {
        seen.add(entry.domain)
        result.push(entry)
      }
    }
    return result
  }, [data, extra])

  const domainNames = useMemo(() => candidates.map((entry) => entry.domain), [candidates])
  const statuses = useAvailabilityStream(domainNames)

  const available = useMemo(
    () => candidates.filter((entry) => statuses[entry.domain] === 'available'),
    [candidates, statuses],
  )
  const availableNames = useMemo(() => available.map((entry) => entry.domain), [available])
  const prices = usePricing(availableNames)

  const checkedCount = useMemo(
    () =>
      candidates.filter((entry) => {
        const status = statuses[entry.domain]
        return status !== undefined && status !== 'checking'
      }).length,
    [candidates, statuses],
  )

  const submit = useCallback(() => {
    const next = query.trim()
    if (!next || !validateQuery(next).valid) return
    setSubmitted(next)
    push(next)
  }, [query, push])

  const runSearch = useCallback(
    (value: string) => {
      setQuery(value)
      const next = value.trim()
      if (!next || !validateQuery(next).valid) {
        setSubmitted('')
        return
      }
      setSubmitted(next)
      push(next)
    },
    [setQuery, push],
  )

  const handleChange = useCallback(
    (value: string) => {
      setQuery(value)
      if (value.trim().length === 0) setSubmitted('')
    },
    [setQuery],
  )

  const showMore = useCallback(async () => {
    if (loadingMore || exhausted) return
    setLoadingMore(true)
    const result = await fetchSuggestions(
      submitted,
      candidates.map((entry) => entry.domain),
    ).catch(() => null)
    if (result) {
      const known = new Set(candidates.map((entry) => entry.domain))
      const fresh = result.domains.filter((entry) => !known.has(entry.domain))
      if (fresh.length === 0) setExhausted(true)
      else setExtra((prev) => [...prev, ...fresh])
    } else {
      setExhausted(true)
    }
    setLoadingMore(false)
  }, [loadingMore, exhausted, submitted, candidates])

  const isIdle = query.trim().length === 0
  const hasCandidates = candidates.length > 0
  const noResults = !isIdle && !isLoading && !error && Boolean(data) && !hasCandidates

  return (
    <div className="w-full space-y-5">
      <SearchInput
        value={query}
        onChange={handleChange}
        onSubmit={submit}
        error={isIdle ? null : liveValidation.error}
      />

      {isIdle && (
        <div className="space-y-4">
          <ExampleChips examples={EXAMPLES} onSelect={runSearch} />
          <HistoryMenu history={history} onSelect={runSearch} onClear={clear} />
        </div>
      )}

      <Favorites favorites={favorites} onRemove={remove} />

      {error && (
        <p role="alert" className="text-sm text-error">
          {error}
        </p>
      )}

      {isLoading && <SuggestSkeleton />}

      {!isLoading && hasCandidates && (
        <ResultsList
          rows={available}
          checkedCount={checkedCount}
          totalCount={candidates.length}
          prices={prices}
          favorites={favorites}
          onToggleFavorite={toggle}
          onShowMore={showMore}
          isLoadingMore={loadingMore}
          canShowMore={!exhausted}
        />
      )}

      {noResults && <p className="text-sm text-muted">No suggestions. Try different words.</p>}

      {isIdle && <HowItWorks />}
    </div>
  )
}
