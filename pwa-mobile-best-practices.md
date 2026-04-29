# PWA Mobile Development Best Practices

> Building production-grade Progressive Web Apps from your iPhone, using Claude Code, deployed to Vercel.

## Table of Contents

1. [Pipeline Overview](#1-pipeline-overview)
2. [Project Scaffolding](#2-project-scaffolding)
3. [Tech Stack](#3-tech-stack)
4. [Design System](#4-design-system)
5. [Coding Standards](#5-coding-standards)
6. [Testing Strategy](#6-testing-strategy)
7. [CI/CD Pipeline](#7-cicd-pipeline)
8. [State Management](#8-state-management)
9. [Database & Backend](#9-database--backend)
10. [PWA & Offline Support](#10-pwa--offline-support)
11. [Security](#11-security)
12. [Environment Variables & Secrets](#12-environment-variables--secrets)
13. [Error Monitoring & Analytics](#13-error-monitoring--analytics)
14. [Performance](#14-performance)

---

## 1. Pipeline Overview

The entire development loop runs from an iPhone:

```
1. Create GitHub repo (once)
2. Connect repo to Claude Code in Claude iOS app
3. Develop (Claude writes code, you review)
4. Push + PR (Claude creates branch and PR)
5. Vercel auto-deploys preview from PR
6. Test preview URL in Safari on iPhone
7. Approve & merge PR in GitHub mobile app
8. Vercel auto-deploys production
9. On to the next
```

### One-Time Setup

- Install the Claude GitHub App on your repos (`/install-github-app` from a Claude Code terminal session)
- Connect GitHub repo to Vercel (vercel.com → Import Project)
- Enable Vercel Authentication with Standard Protection per project
- Create a template repo (see Section 2) to bootstrap new projects fast

---

## 2. Project Scaffolding

Use a GitHub template repo so every new project starts with the right structure. Create new projects with "Use this template" from the GitHub mobile app.

```
my-app/
├── CLAUDE.md                  # Claude Code instructions (see companion doc)
├── index.html                 # Entry point
├── package.json
├── vite.config.ts
├── tsconfig.json
├── .eslintrc.cjs
├── .prettierrc
├── .github/
│   └── workflows/
│       └── ci.yml             # Lint + test + build
├── public/
│   ├── manifest.json          # PWA manifest
│   ├── sw.js                  # Service worker
│   ├── icon-192.png
│   ├── icon-512.png
│   └── apple-touch-icon.png
├── src/
│   ├── main.tsx               # App entry
│   ├── App.tsx                # Root component
│   ├── components/            # Reusable UI components
│   ├── pages/                 # Route-level components
│   ├── hooks/                 # Custom React hooks
│   ├── lib/                   # Utilities, API clients, helpers
│   ├── stores/                # State management (Zustand)
│   └── types/                 # TypeScript type definitions
└── tests/
    ├── unit/                  # Vitest unit tests
    └── e2e/                   # Playwright tests (optional)
```

### Template `package.json` (key dependencies)

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint src/ --ext .ts,.tsx",
    "format": "prettier --write src/",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "react": "^18",
    "react-dom": "^18",
    "react-router-dom": "^6",
    "konsta": "^3",
    "zustand": "^4"
  },
  "devDependencies": {
    "typescript": "^5",
    "vite": "^5",
    "vitest": "^1",
    "@vitejs/plugin-react": "^4",
    "tailwindcss": "^3",
    "eslint": "^8",
    "prettier": "^3"
  }
}
```

---

## 3. Tech Stack

| Layer | Choice | Rationale |
|-------|--------|-----------|
| Language | TypeScript (strict mode) | Type safety, better Claude Code output, catches errors at build time |
| Framework | React 18 | Broad ecosystem, Claude knows it deeply, Konsta UI support |
| Build tool | Vite | Fast dev server, fast builds, zero config for Vercel |
| Styling | Tailwind CSS | Utility-first, works with Konsta UI, no context switching |
| Design system | Konsta UI (iOS theme) | Pixel-perfect Apple aesthetic out of the box |
| Routing | React Router v6 | Standard, lightweight, works with PWA navigation |
| State | Zustand | Minimal boilerplate, TypeScript-friendly, no providers |
| Database | Supabase | Postgres, auth, realtime, generous free tier |
| Hosting | Vercel | Auto-deploy from GitHub, preview URLs per PR, free tier |
| Testing | Vitest + Testing Library | Fast, Vite-native, same API as Jest |

---

## 4. Design System

### Konsta UI with iOS Theme

Every app uses Konsta UI with `theme="ios"` as the foundation. This gives a native Apple look without custom CSS work.

```tsx
import { App, Page, Navbar } from 'konsta/react';

export default function MyApp() {
  return (
    <App theme="ios" safeAreas>
      <Page>
        <Navbar title="My App" />
        {/* content */}
      </Page>
    </App>
  );
}
```

### Design Principles

- **Apple-like**: Clean, sleek, modern, minimalistic, calm
- **Mobile-first**: Design for iPhone viewport first, scale up if needed
- **Touch targets**: Minimum 44×44px for all interactive elements
- **Whitespace**: Generous padding and margins — let content breathe
- **Typography**: Use system font stack (`-apple-system, BlinkMacSystemFont, ...`)
- **Colors**: Muted palette, avoid harsh contrasts, use Konsta's iOS defaults
- **Animations**: Subtle, purposeful, 200-300ms transitions
- **Dark mode**: Support from day one — Konsta handles this with the `dark` prop

### Custom Tailwind Overrides

Keep a minimal `tailwind.config.js` that extends Konsta's defaults:

```js
const konstaConfig = require('konsta/config');

module.exports = konstaConfig({
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      // Only add project-specific overrides here
    },
  },
});
```

---

## 5. Coding Standards

### TypeScript

- **Strict mode**: Always. `"strict": true` in tsconfig.json
- **No `any`**: Use `unknown` and narrow with type guards
- **Interfaces for props**: Every component gets a typed props interface
- **Enums**: Prefer `as const` objects over TypeScript enums

```tsx
// Props interface for every component
interface TodoItemProps {
  id: string;
  title: string;
  completed: boolean;
  onToggle: (id: string) => void;
}

// Use as const for enum-like values
const Status = {
  Active: 'active',
  Completed: 'completed',
  Archived: 'archived',
} as const;

type Status = typeof Status[keyof typeof Status];
```

### React Conventions

- **Functional components only**: No class components
- **Named exports**: `export function TodoItem()` not `export default`
- **Custom hooks for logic**: Extract business logic into `useX` hooks
- **Co-locate related files**: Component + hook + types in the same directory when they're tightly coupled
- **Keep components small**: If it exceeds ~100 lines, split it

### Formatting & Linting

- **Prettier**: Format on save. Single quotes, no semicolons, trailing commas
- **ESLint**: React recommended + TypeScript strict rules
- **No magic numbers**: Extract to named constants
- **No commented-out code**: Delete it, Git remembers

```json
// .prettierrc
{
  "semi": false,
  "singleQuote": true,
  "trailingComma": "all",
  "printWidth": 80,
  "tabWidth": 2
}
```

---

## 6. Testing Strategy

### What's Realistic from a Phone?

Claude Code writes the tests. You review them in the PR. CI runs them automatically. You never need to run tests manually on your phone.

### Testing Pyramid

1. **Unit tests (Vitest)** — the foundation
   - Pure functions, utilities, helpers
   - Zustand store logic
   - Custom hooks (with `renderHook`)
   - Data transformations and validation

2. **Component tests (Vitest + Testing Library)** — the middle
   - Render components with test props
   - Verify user interactions (click, type, swipe)
   - Test conditional rendering
   - Focus on behavior, not implementation

3. **E2E tests (Playwright)** — optional, for critical paths
   - Only for apps with complex user flows
   - Run against Vercel preview deployments
   - Login flows, checkout, multi-step forms

### Testing Rules

- **Claude Code writes tests alongside features**: Every PR that adds functionality includes tests
- **Tests must pass in CI before merge**: No exceptions
- **Never modify test files to make them pass**: Fix the implementation instead (your NS team's core rule applies here too)
- **Test behavior, not implementation**: Don't test that `useState` was called — test that the UI updates
- **Minimum coverage target**: 80% for utilities/stores, focus on critical paths for components

### Example Test

```tsx
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { TodoItem } from './TodoItem'

describe('TodoItem', () => {
  it('calls onToggle when tapped', () => {
    const onToggle = vi.fn()
    render(
      <TodoItem id="1" title="Buy milk" completed={false} onToggle={onToggle} />
    )
    
    fireEvent.click(screen.getByText('Buy milk'))
    expect(onToggle).toHaveBeenCalledWith('1')
  })

  it('shows checkmark when completed', () => {
    render(
      <TodoItem id="1" title="Buy milk" completed={true} onToggle={vi.fn()} />
    )
    
    expect(screen.getByRole('checkbox')).toBeChecked()
  })
})
```

---

## 7. CI/CD Pipeline

### GitHub Actions Workflow

Every push and PR triggers lint, test, and build. Vercel handles deployment separately.

```yaml
# .github/workflows/ci.yml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  ci:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'
      - run: npm ci
      - run: npm run lint
      - run: npm run test
      - run: npm run build
```

### CI Rules

- **All checks must pass before merge**: Branch protection on `main`
- **No direct pushes to `main`**: Everything goes through PRs
- **Claude Code auto-fix**: Enable auto-fix on PRs so Claude resolves CI failures and review comments automatically
- **Keep CI fast**: Target under 2 minutes. If tests slow down, split or parallelize

### Vercel Deployment

- **Preview deployments**: Every PR gets a unique URL automatically
- **Production deployment**: Merging to `main` deploys to production
- **No manual deploys**: The pipeline handles everything

---

## 8. State Management

### Zustand as the Default

Zustand is the right fit for this workflow: minimal boilerplate, no providers to wrap, TypeScript-friendly, and Claude Code produces clean Zustand code consistently.

```tsx
import { create } from 'zustand'

interface Todo {
  id: string
  title: string
  completed: boolean
}

interface TodoStore {
  todos: Todo[]
  addTodo: (title: string) => void
  toggleTodo: (id: string) => void
  removeTodo: (id: string) => void
}

export const useTodoStore = create<TodoStore>((set) => ({
  todos: [],
  addTodo: (title) =>
    set((state) => ({
      todos: [...state.todos, { id: crypto.randomUUID(), title, completed: false }],
    })),
  toggleTodo: (id) =>
    set((state) => ({
      todos: state.todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      ),
    })),
  removeTodo: (id) =>
    set((state) => ({
      todos: state.todos.filter((t) => t.id !== id),
    })),
}))
```

### State Guidelines

- **One store per domain**: `useTodoStore`, `useAuthStore`, `useSettingsStore`
- **Keep stores flat**: Avoid deeply nested state objects
- **Derive, don't duplicate**: Compute values in selectors, don't store computed state
- **Persist when needed**: Use Zustand's `persist` middleware with `localStorage` for offline-friendly state
- **React Query for server state**: If the app fetches data from Supabase, use TanStack Query for caching/sync. Zustand handles local-only UI state

---

## 9. Database & Backend

### Supabase as the Default

Use Supabase when an app needs a database, auth, or realtime features.

```tsx
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
)
```

### Database Guidelines

- **Row Level Security (RLS)**: Always enable. No exceptions. Every table gets RLS policies
- **TypeScript types from schema**: Use Supabase CLI to generate types from your database schema
- **Migrations in repo**: Store SQL migrations in `supabase/migrations/` so the schema is version-controlled
- **Edge Functions for server logic**: When you need server-side code (webhooks, cron, sensitive operations), use Supabase Edge Functions (Deno-based)
- **Realtime sparingly**: Only subscribe to realtime channels when the UX genuinely needs it (collaborative features, live updates)

### For Simple Apps

If an app only needs basic persistence (scores, preferences, small datasets), consider:

- **localStorage + Zustand persist**: Zero infrastructure, works offline
- **Supabase**: When you need multi-device sync or auth

---

## 10. PWA & Offline Support

### PWA Essentials (Every App Gets These)

#### Web App Manifest

```json
// public/manifest.json
{
  "name": "My App",
  "short_name": "MyApp",
  "description": "A brief description",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#ffffff",
  "orientation": "portrait-primary",
  "icons": [
    { "src": "/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
```

#### HTML Meta Tags

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<meta name="theme-color" content="#ffffff" />
<meta name="apple-mobile-web-app-capable" content="yes" />
<meta name="apple-mobile-web-app-status-bar-style" content="default" />
<link rel="manifest" href="/manifest.json" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
```

### Service Worker Strategy

Use a tiered approach based on app complexity:

#### Tier 1: Cache-first for static assets (default for all apps)

```js
// public/sw.js
const CACHE_NAME = 'app-v1'
const STATIC_ASSETS = ['/', '/index.html', '/manifest.json']

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(STATIC_ASSETS)))
})

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request))
  )
})
```

#### Tier 2: Network-first for API calls (apps with Supabase)

API requests go to network first, fall back to cache. Static assets stay cache-first.

#### Tier 3: Background sync (apps that need offline writes)

Queue writes in IndexedDB when offline, replay when connection returns. Only implement if the app genuinely needs offline-write support.

### Offline Guidelines

- **Start with Tier 1**: Every app should at least load its shell offline
- **Bump the cache version**: When deploying new versions, increment `CACHE_NAME` so old caches are cleared
- **Don't over-engineer**: Most personal apps only need Tier 1. Add complexity when you feel the pain

---

## 11. Security

### Vercel Deployment Protection

- **Vercel Authentication + Standard Protection**: Enable on every project. This puts a login screen in front of all deployments
- **Hobby plan**: Supports 1 external user. Enough for personal projects
- **Pro plan**: If you need to share with more people, or want password protection

### App-Level Security

- **Supabase RLS**: Every table. No exceptions
- **Never expose secrets in client code**: All keys in environment variables
- **Validate inputs**: Both client-side (UX) and server-side (Supabase RLS/Edge Functions)
- **HTTPS only**: Vercel handles this automatically
- **Content Security Policy**: Add CSP headers via `vercel.json` for production apps

---

## 12. Environment Variables & Secrets

### How It Works

Vercel injects environment variables at build time. Supabase keys go here.

```bash
# In Vercel Dashboard → Project → Settings → Environment Variables
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbG...
```

### Rules

- **`VITE_` prefix**: Required for variables that need to be accessible in client-side code (Vite convention)
- **Never commit `.env` files**: Add `.env*` to `.gitignore`
- **Use `.env.example`**: Commit a template with placeholder values so Claude Code knows what variables the app expects
- **Separate per environment**: Vercel lets you set different values for Preview vs Production
- **Anon key is public**: Supabase's anon key is designed to be public — security comes from RLS, not key secrecy
- **Service role key stays server-side**: Never expose `service_role` keys in client code. Use Edge Functions for operations that need elevated access

```bash
# .env.example (committed to repo)
VITE_SUPABASE_URL=your-project-url
VITE_SUPABASE_ANON_KEY=your-anon-key
```

---

## 13. Error Monitoring & Analytics

### Error Monitoring: Sentry (Free Tier)

Know when your apps break without staring at the console.

```tsx
import * as Sentry from '@sentry/react'

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  environment: import.meta.env.MODE,
  tracesSampleRate: 0.1,  // 10% of transactions for performance
})
```

- **Free tier**: 5,000 errors/month, enough for personal apps
- **Source maps**: Upload during build for readable stack traces
- **Alerts**: Get notified when new errors appear (email or Slack)

### Analytics: Vercel Analytics or Plausible

- **Vercel Analytics**: Zero-config, privacy-friendly, built into the dashboard. Shows Web Vitals and page views. Free tier available
- **Plausible**: If you want more control. Privacy-first, lightweight script, no cookies. Free self-hosted or $9/mo hosted

### Guidelines

- **Error monitoring on every production app**: Non-negotiable. You won't be watching logs
- **Analytics are optional**: Add when you care about usage patterns
- **Don't over-track**: You're building personal apps, not ad-tech. Page views and errors are enough

---

## 14. Performance

### Core Web Vitals Targets

- **LCP** (Largest Contentful Paint): < 2.5s
- **FID** (First Input Delay): < 100ms
- **CLS** (Cumulative Layout Shift): < 0.1

### Performance Rules

- **Bundle size matters**: Vite tree-shakes, but watch your imports. Avoid importing entire libraries when you need one function
- **Lazy load routes**: Use `React.lazy()` for route-level code splitting
- **Optimize images**: Use WebP, size appropriately, include `width` and `height` attributes
- **System fonts**: The system font stack loads instantly — no web font downloads
- **Preconnect to Supabase**: `<link rel="preconnect" href="https://xxxxx.supabase.co" />`
- **Lighthouse in Safari**: Run audits on your deployed preview URLs to catch regressions

### Mobile-Specific Performance

- **Use `dvh` not `vh`**: Dynamic viewport height accounts for mobile browser chrome
- **Safe area insets**: `env(safe-area-inset-top)` etc. for notched phones
- **Avoid large JS bundles**: Target < 200KB gzipped for initial load
- **Touch responsiveness**: No hover-only interactions. Tap should feel instant
- **Scroll performance**: Use CSS `will-change` sparingly, avoid layout thrashing

---

## Changelog

| Date | Change |
|------|--------|
| 2026-04-04 | Initial version |
