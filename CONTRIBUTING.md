# Contributing to Vacant

Thanks for your interest in improving Vacant. Issues and pull requests are welcome.

## Getting started

Vacant uses [Bun](https://bun.sh).

```bash
bun install
cp .env.example .env.local   # add your OpenRouter key
bun dev
```

## Before you open a pull request

Run the full gate and make sure it passes clean:

```bash
bun run lint
bun run typecheck
bun run format:check
bun run test
```

`bun run format` fixes formatting for you.

## Code standards

- No comments in code. Prefer clear names and small, focused functions.
- Keep modules single-purpose and reuse shared logic from `lib/`.
- Strict TypeScript. Validate every external boundary with `zod`.
- Add or update tests for any behavior change. Tests live in `__tests__/`.
- Keep the UI calm and deliberate. Animate only `transform` and `opacity`, and honor `prefers-reduced-motion`.

## Commits and pull requests

- Write clear, descriptive commit messages.
- Keep pull requests focused on a single change.
- Describe what changed and why, and how you verified it.

## Reporting bugs and ideas

Use the issue templates to report a bug or request a feature.
