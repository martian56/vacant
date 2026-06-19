import { Suspense } from 'react'
import { DomainFinder } from '@/components/domain-finder'
import { Wordmark, IconGitHub } from '@/components/icons'
import { modelDisplayName } from '@/lib/config'
import { GITHUB_URL } from '@/lib/links'

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto flex w-full max-w-2xl items-center justify-between px-5 py-5">
        <Wordmark />
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
        >
          <IconGitHub className="h-4 w-4" />
          GitHub
        </a>
      </header>

      <main className="mx-auto w-full max-w-2xl flex-1 px-5 pt-14 pb-24 sm:pt-20">
        <div className="mb-8 space-y-3">
          <h1 className="text-3xl font-medium tracking-tight text-balance sm:text-[2.5rem] sm:leading-[1.1]">
            Find a domain that&rsquo;s actually available.
          </h1>
          <p className="max-w-md text-base font-light text-muted">
            Describe your brand in plain words, or sketch the shape with{' '}
            <span className="font-mono text-sm text-accent">(patterns)</span>. You only see names
            you can register.
          </p>
        </div>

        <Suspense fallback={<div className="h-14 animate-pulse rounded-xl bg-black/[0.04]" />}>
          <DomainFinder />
        </Suspense>
      </main>

      <footer className="mx-auto w-full max-w-2xl px-5 py-8 text-xs font-light text-faint">
        Open source · self-hosted · suggestions by {modelDisplayName()}
      </footer>
    </div>
  )
}
