'use client'

import type { RankedDomain } from '@/lib/ranking'
import { DomainRow } from './domain-row'
import { Button } from './ui/button'

type ResultsListProps = {
  rows: RankedDomain[]
  checkedCount: number
  totalCount: number
  prices: Record<string, string | null>
  favorites: string[]
  onToggleFavorite: (domain: string) => void
  onShowMore: () => void
  isLoadingMore: boolean
  canShowMore: boolean
}

export function ResultsList({
  rows,
  checkedCount,
  totalCount,
  prices,
  favorites,
  onToggleFavorite,
  onShowMore,
  isLoadingMore,
  canShowMore,
}: ResultsListProps) {
  const checking = checkedCount < totalCount
  const empty = rows.length === 0

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-1 text-sm text-muted" aria-live="polite">
        <span>
          <span className="font-medium text-ink">{rows.length}</span> available
        </span>
        {checking && (
          <span className="flex items-center gap-1.5 text-xs">
            <span className="animate-dot h-1 w-1 rounded-full bg-faint" />
            checking {checkedCount}/{totalCount}
          </span>
        )}
      </div>

      {!empty && (
        <div className="divide-y divide-divider/70 overflow-hidden rounded-xl border border-divider bg-surface">
          {rows.map((entry) => (
            <DomainRow
              key={entry.domain}
              domain={entry.domain}
              status="available"
              price={prices[entry.domain]}
              rationale={entry.rationale}
              isFavorite={favorites.includes(entry.domain)}
              onToggleFavorite={() => onToggleFavorite(entry.domain)}
            />
          ))}
        </div>
      )}

      {empty && checking && (
        <div className="space-y-1.5" aria-hidden>
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-12 rounded-lg bg-black/[0.04]" />
          ))}
        </div>
      )}

      {empty && !checking && (
        <p className="px-1 text-sm text-muted">
          No available names in this batch. Try Show more or different words.
        </p>
      )}

      {canShowMore && (
        <div className="flex justify-center pt-1">
          <Button variant="secondary" onClick={onShowMore} disabled={isLoadingMore}>
            {isLoadingMore ? 'Finding more…' : 'Show more'}
          </Button>
        </div>
      )}
    </div>
  )
}
