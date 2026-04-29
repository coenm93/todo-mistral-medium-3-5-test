# CLAUDE.md

> Instructions for Claude Code when working on this project.

## Project Overview

This is a Progressive Web App built with React, TypeScript, Tailwind CSS, and Konsta UI. It is deployed to Vercel and developed primarily from an iPhone using Claude Code.

## Tech Stack

- **Language**: TypeScript (strict mode)
- **Framework**: React 18
- **Build tool**: Vite
- **Styling**: Tailwind CSS
- **Design system**: Konsta UI with `theme="ios"`
- **State management**: Zustand
- **Database**: Supabase (if applicable)
- **Testing**: Vitest + React Testing Library (unit/integration), Playwright + Cucumber (e2e/BDD)
- **Hosting**: Vercel

## Design Philosophy

Every UI decision should look like Apple designed it: clean, sleek, modern, minimalistic, calm.

- Use Konsta UI components with iOS theme as the foundation
- Generous whitespace — let content breathe
- System font stack — no web fonts
- Muted color palette, subtle animations (200-300ms)
- Touch targets minimum 44×44px
- Support dark mode from day one using Konsta's `dark` prop
- Mobile-first: design for iPhone viewport, scale up only if needed

## Coding Standards

### TypeScript

- Strict mode is enabled. Never use `any` — use `unknown` and narrow with type guards
- Define a typed props interface for every component
- Prefer `as const` objects over TypeScript enums
- Export types from `src/types/` when shared across modules

### React

- Functional components only, with named exports
- Extract business logic into custom `useX` hooks in `src/hooks/`
- Keep components under ~100 lines. Split when they grow beyond that
- Co-locate tightly coupled component + hook + types in the same directory

### Formatting

- Prettier config: single quotes, no semicolons, trailing commas
- No magic numbers — extract to named constants
- No commented-out code — delete it, Git remembers

### File Organization

```
src/
├── components/    # Reusable UI components
├── pages/         # Route-level components
├── hooks/         # Custom React hooks
├── lib/           # Utilities, API clients, helpers
├── stores/        # Zustand stores (one per domain)
└── types/         # Shared TypeScript type definitions
```

## State Management

- Use Zustand for client-side state. One store per domain (e.g., `useTodoStore`, `useAuthStore`)
- Keep stores flat — avoid deeply nested state
- Derive computed values in selectors, don't duplicate state
- Use Zustand's `persist` middleware when offline persistence is needed
- Use TanStack Query for server state (Supabase data fetching/caching)

## Database (Supabase)

- Row Level Security (RLS) is mandatory on every table. No exceptions
- Store SQL migrations in `supabase/migrations/`
- Use generated TypeScript types from the Supabase schema
- Supabase anon key is public by design — security comes from RLS
- Never expose the `service_role` key in client code

## Testing

### Testing Pyramid

This project enforces behavior-focused tests at every level:

| Level | Tool | Location | Runs in CI |
|-------|------|----------|------------|
| Unit | Vitest | `tests/unit/` | Yes |
| Integration | Vitest + RTL | `tests/unit/` (component tests) | Yes |
| E2E / BDD | Playwright + Cucumber | `tests/e2e/` | Yes (separate job) |

### Rules

- **Every PR that adds functionality must include tests at the appropriate level(s)**
- **Never modify test files to make them pass** — fix the implementation instead
- Test behavior, not implementation details
- Tests must pass in CI before a PR can be merged
- User-facing features require a BDD `.feature` file

### When to Write Which Test

- **New utility function** — unit test in `tests/unit/`
- **New component** — integration test with RTL in `tests/unit/`
- **New page or user flow** — BDD feature file in `tests/e2e/features/`
- **Bug fix** — regression test at the lowest level that catches the bug

### Unit & Integration Tests (Vitest)

- **Always test**: Pure functions, utility helpers, Zustand store logic, custom hooks, data validation
- **Test important paths**: Component rendering, user interactions, conditional UI
- **Skip**: Styling, third-party library internals, trivial getters/setters

```tsx
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'

describe('ComponentName', () => {
  it('describes the expected behavior', () => {
    // Arrange → Act → Assert
  })
})
```

### E2E / BDD Tests (Playwright + Cucumber)

- Write feature files in Gherkin in `tests/e2e/features/`
- Write step definitions in TypeScript in `tests/e2e/steps/`
- Each user-facing feature should have at least one `.feature` file covering the happy path
- Use `playwright-bdd` to generate Playwright tests from feature files
- Test against the production build (`vite preview`), not dev mode
- Target Chromium + Mobile Safari (emulated) in CI

```gherkin
Feature: Feature Name

  Scenario: Describes a user journey
    Given some precondition
    When the user does something
    Then the expected outcome occurs
```

### NPM Scripts

| Command | Purpose |
|---------|---------|
| `npm run test` | Run unit + integration tests |
| `npm run test:watch` | Run unit tests in watch mode |
| `npm run test:e2e` | Run BDD e2e tests (generates + runs) |
| `npm run test:e2e:headed` | Run e2e with visible browser |
| `npm run test:all` | Run all tests (unit + e2e) |

## PWA Requirements

Every app must include:

- `public/manifest.json` with app name, icons (192px + 512px), `display: standalone`
- `public/sw.js` with cache-first strategy for static assets
- Viewport meta tag with `viewport-fit=cover`
- `apple-mobile-web-app-capable` and `apple-touch-icon` meta tags
- `theme-color` meta tag matching the app's background

## Environment Variables

- Prefix client-accessible variables with `VITE_`
- Never commit `.env` files — they are in `.gitignore`
- Maintain `.env.example` with placeholder values
- Set actual values in Vercel Dashboard → Project → Settings → Environment Variables

## Git Workflow

- All changes go through PRs against `main` — no direct pushes
- One feature/fix per PR. Keep PRs small and focused
- Write clear PR descriptions that explain what and why
- CI must pass (lint + test + build + e2e) before merge
- Use auto-fix to resolve CI failures and review comments

## Performance Targets

- Initial JS bundle: < 200KB gzipped
- Largest Contentful Paint: < 2.5s
- Use `React.lazy()` for route-level code splitting
- Use `dvh` units instead of `vh` for mobile viewport height
- Include `width` and `height` on all images
- Preconnect to external origins (Supabase) in the HTML head

## Plan Mode Requirements

When creating implementation plans (plan mode), every plan MUST include a **Testing Strategy** section that specifies:

1. **Test levels needed**: Which of unit / integration / e2e apply to this change
2. **Test files to create**: Exact file paths for new test files
3. **Key scenarios**: Bullet list of what behaviors to test
4. **Feature files**: For any user-facing change, include a draft `.feature` file outline in Gherkin

A plan without a testing strategy is incomplete and must not be executed.

### Example Testing Strategy Section

```markdown
## Testing Strategy

**Levels**: Unit + E2E

**Unit tests** (`tests/unit/cartStore.test.ts`):
- Adding items increments count
- Removing items decrements count
- Total is calculated correctly

**E2E feature** (`tests/e2e/features/shopping-cart.feature`):
- Scenario: User adds item to cart
- Scenario: User removes item from cart
- Scenario: Cart persists across page refresh
```

## Things Claude Code Must Never Do

- Push directly to `main`
- Commit `.env` files or secrets
- Disable TypeScript strict mode
- Use `any` types
- Skip writing tests for new functionality (unit, integration, or e2e as appropriate)
- Create a plan without a Testing Strategy section
- Modify existing test files to make them pass
- Remove RLS policies from Supabase tables
- Expose the Supabase `service_role` key in client code
