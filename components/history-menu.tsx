'use client'

type HistoryMenuProps = {
  history: string[]
  onSelect: (query: string) => void
  onClear: () => void
}

export function HistoryMenu({ history, onSelect, onClear }: HistoryMenuProps) {
  if (history.length === 0) return null

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs tracking-wide text-faint uppercase">Recent</span>
      {history.map((query) => (
        <button
          key={query}
          type="button"
          onClick={() => onSelect(query)}
          className="max-w-[16rem] truncate rounded-lg border border-divider bg-surface px-2.5 py-1 text-xs text-muted transition-colors hover:border-ink/30 hover:text-ink"
        >
          {query}
        </button>
      ))}
      <button
        type="button"
        onClick={onClear}
        className="text-xs text-faint underline-offset-2 transition-colors hover:text-ink hover:underline"
      >
        Clear
      </button>
    </div>
  )
}
