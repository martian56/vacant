'use client'

import { useRef } from 'react'
import { extractPatterns, isSlashPattern } from '@/lib/patterns'
import { cn } from '@/lib/utils'
import { IconSearch, IconCross } from './icons'

type SegmentKind = 'literal' | 'ai' | 'slash'
type Segment = { text: string; kind: SegmentKind }

const SEGMENT_CLASS: Record<SegmentKind, string> = {
  literal: 'text-ink',
  ai: 'rounded-[3px] bg-accent/10 text-accent',
  slash: 'rounded-[3px] bg-black/[0.05] text-ink/80',
}

function tokenize(query: string): Segment[] {
  const patterns = extractPatterns(query)
  if (patterns.length === 0) return [{ text: query, kind: 'literal' }]

  const segments: Segment[] = []
  let cursor = 0
  for (const pattern of patterns) {
    if (pattern.start > cursor) {
      segments.push({ text: query.slice(cursor, pattern.start), kind: 'literal' })
    }
    segments.push({
      text: query.slice(pattern.start, pattern.end),
      kind: isSlashPattern(pattern.body) ? 'slash' : 'ai',
    })
    cursor = pattern.end
  }
  if (cursor < query.length) {
    segments.push({ text: query.slice(cursor), kind: 'literal' })
  }
  return segments
}

type SearchInputProps = {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  error?: string | null
}

export function SearchInput({ value, onChange, onSubmit, error }: SearchInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const layerRef = useRef<HTMLDivElement>(null)

  const syncScroll = () => {
    if (layerRef.current && inputRef.current) {
      layerRef.current.scrollLeft = inputRef.current.scrollLeft
    }
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit()
      }}
    >
      <div
        className={cn(
          'flex items-center rounded-xl bg-surface shadow-border transition-shadow duration-150',
          'focus-within:shadow-border-strong',
          error && 'shadow-[0_0_0_1px_var(--color-error)]',
        )}
      >
        <button
          type="submit"
          aria-label="Search"
          className="flex items-center pl-4 text-muted transition-colors hover:text-ink"
        >
          <IconSearch className="h-[18px] w-[18px]" />
        </button>

        <div className="relative flex-1">
          <div
            ref={layerRef}
            aria-hidden
            className="pointer-events-none absolute inset-0 overflow-hidden whitespace-pre px-3 py-3.5 text-base leading-6"
          >
            {tokenize(value).map((segment, index) => (
              <span key={index} className={SEGMENT_CLASS[segment.kind]}>
                {segment.text}
              </span>
            ))}
          </div>

          <input
            ref={inputRef}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            onScroll={syncScroll}
            placeholder="Describe your brand, or sketch it with (patterns)…"
            aria-label="Domain search"
            aria-invalid={Boolean(error)}
            spellCheck={false}
            autoComplete="off"
            className="relative w-full bg-transparent px-3 py-3.5 text-base leading-6 text-transparent caret-ink outline-none placeholder:text-faint"
          />
        </div>

        {value.length > 0 && (
          <button
            type="button"
            onClick={() => {
              onChange('')
              inputRef.current?.focus()
            }}
            aria-label="Clear search"
            className="mr-2 flex h-8 w-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-black/[0.04] hover:text-ink"
          >
            <IconCross className="h-4 w-4" />
          </button>
        )}
      </div>

      {error && (
        <p role="alert" className="mt-2 text-sm text-error">
          {error}
        </p>
      )}
    </form>
  )
}
