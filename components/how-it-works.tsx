const RULES = [
  { token: 'plain words', label: 'Describe the brand and the AI proposes names.' },
  { token: '(animals)', label: 'A slot the AI fills in.' },
  { token: '(com/io)', label: 'Exact options. No AI, no guessing.' },
]

export function HowItWorks() {
  return (
    <div className="rounded-xl border border-divider bg-surface p-6">
      <h2 className="text-sm font-medium text-ink">How it works</h2>
      <dl className="mt-4 space-y-3">
        {RULES.map((rule) => (
          <div key={rule.token} className="flex items-baseline gap-3">
            <dt className="w-28 shrink-0 font-mono text-xs text-accent">{rule.token}</dt>
            <dd className="text-sm font-light text-muted">{rule.label}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-sm font-light text-muted">
        Every suggestion is checked live, so you only see domains you can actually register.
      </p>
    </div>
  )
}
