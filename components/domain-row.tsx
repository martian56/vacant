'use client'

import { useState } from 'react'
import type { ReactNode } from 'react'
import type { AvailabilityState } from '@/lib/types'
import { REGISTRARS } from '@/lib/registrars'
import { cn } from '@/lib/utils'
import { IconCheck, IconCross, IconStar, IconCopy, IconExternal } from './icons'

type DomainRowProps = {
  domain: string
  status: AvailabilityState
  price?: string | null
  rationale?: string
  isFavorite: boolean
  onToggleFavorite: () => void
}

function RowAction({
  onClick,
  label,
  children,
}: {
  onClick: () => void
  label: string
  children: ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-muted transition-colors hover:bg-black/[0.04] hover:text-ink"
    >
      {children}
      <span>{label}</span>
    </button>
  )
}

function StatusBadge({ status }: { status: AvailabilityState }) {
  if (status === 'checking') {
    return (
      <span className="flex items-center gap-1" role="status" aria-label="Checking availability">
        {[0, 1, 2].map((index) => (
          <span
            key={index}
            className="animate-dot h-1 w-1 rounded-full bg-faint"
            style={{ animationDelay: `${index * 160}ms` }}
          />
        ))}
      </span>
    )
  }

  if (status === 'available') {
    return (
      <span className="inline-flex items-center gap-1 text-available">
        <IconCheck className="h-4 w-4" />
        <span className="text-xs font-medium">Available</span>
      </span>
    )
  }

  if (status === 'taken') {
    return (
      <span className="inline-flex items-center gap-1 text-faint">
        <IconCross className="h-4 w-4" />
        <span className="text-xs font-medium">Taken</span>
      </span>
    )
  }

  return <span className="text-xs text-faint">unverified</span>
}

export function DomainRow({
  domain,
  status,
  price,
  rationale,
  isFavorite,
  onToggleFavorite,
}: DomainRowProps) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(domain)
      setCopied(true)
      setTimeout(() => setCopied(false), 1200)
    } catch {
      return
    }
  }

  const available = status === 'available'
  const taken = status === 'taken'

  return (
    <div className="group flex items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-black/[0.015]">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onToggleFavorite}
          aria-label={isFavorite ? `Remove ${domain} from favorites` : `Save ${domain}`}
          aria-pressed={isFavorite}
          className={cn(
            'flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-colors',
            isFavorite
              ? 'text-accent opacity-100'
              : 'text-faint opacity-0 hover:text-ink group-hover:opacity-100',
          )}
        >
          <IconStar className="h-4 w-4" filled={isFavorite} />
        </button>

        <div className="min-w-0">
          <span
            translate="no"
            className={cn('font-mono text-[15px]', taken ? 'text-faint line-through' : 'text-ink')}
          >
            {domain}
          </span>
          {rationale && <p className="truncate text-xs font-light text-muted">{rationale}</p>}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        {available && (
          <div className="hidden items-center gap-1 group-hover:flex">
            <RowAction onClick={copy} label={copied ? 'Copied' : 'Copy'}>
              <IconCopy className="h-3.5 w-3.5" />
            </RowAction>
            {REGISTRARS.map((registrar) => (
              <a
                key={registrar.name}
                href={registrar.buildUrl(domain)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md px-2 py-1 text-xs text-muted transition-colors hover:bg-black/[0.04] hover:text-ink"
              >
                {registrar.name}
              </a>
            ))}
          </div>
        )}

        {taken && (
          <a
            href={`https://${domain}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1 rounded-md px-2 py-1 text-xs text-muted transition-colors hover:bg-black/[0.04] hover:text-ink group-hover:flex"
          >
            Visit <IconExternal className="h-3 w-3" />
          </a>
        )}

        {available && price && <span className="tnum text-xs text-muted">{price}</span>}

        <StatusBadge status={status} />
      </div>
    </div>
  )
}
