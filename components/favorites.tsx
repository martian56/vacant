'use client'

import { IconCross } from './icons'

type FavoritesProps = {
  favorites: string[]
  onRemove: (domain: string) => void
}

export function Favorites({ favorites, onRemove }: FavoritesProps) {
  if (favorites.length === 0) return null

  return (
    <div className="rounded-xl border border-divider bg-surface p-4">
      <h2 className="mb-3 text-xs font-medium tracking-wide text-muted uppercase">Saved</h2>
      <div className="flex flex-wrap gap-2">
        {favorites.map((domain) => (
          <span
            key={domain}
            className="inline-flex items-center gap-1.5 rounded-lg border border-divider px-2.5 py-1 font-mono text-xs text-ink"
          >
            <span translate="no">{domain}</span>
            <button
              type="button"
              onClick={() => onRemove(domain)}
              aria-label={`Remove ${domain} from favorites`}
              className="text-faint transition-colors hover:text-error"
            >
              <IconCross className="h-3 w-3" />
            </button>
          </span>
        ))}
      </div>
    </div>
  )
}
