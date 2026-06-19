'use client'

type ExampleChipsProps = {
  examples: string[]
  onSelect: (value: string) => void
}

export function ExampleChips({ examples, onSelect }: ExampleChipsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {examples.map((example) => (
        <button
          key={example}
          type="button"
          onClick={() => onSelect(example)}
          className="rounded-lg border border-divider bg-surface px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-ink/30 hover:text-ink"
        >
          {example}
        </button>
      ))}
    </div>
  )
}
