# PWA Template

A template for building Progressive Web Apps from your iPhone using Claude Code, deployed to Vercel.

## Stack

- **React 18** + **TypeScript** (strict mode)
- **Vite** for builds
- **Tailwind CSS** + **Konsta UI** (iOS theme) for Apple-like design
- **Zustand** for state management
- **Vitest** + **React Testing Library** for tests
- **GitHub Actions** for CI (lint + test + build)
- **Vercel** for hosting with auto-deploy

## Getting Started

### Use This Template

1. Click **"Use this template"** on GitHub to create a new repo
2. Connect the repo to Claude Code in the Claude iOS app
3. Connect the repo to Vercel for auto-deployments
4. Update `public/manifest.json` with your app name and description
5. Replace the placeholder icons in `public/` with your app icons
6. Start building in `src/pages/HomePage.tsx`

### Local Development

```bash
npm install
npm run dev
```

### Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run format` | Format with Prettier |
| `npm run test` | Run tests once |
| `npm run test:watch` | Run tests in watch mode |

## Project Structure

```
src/
├── components/    # Reusable UI components
├── pages/         # Route-level components
├── hooks/         # Custom React hooks
├── lib/           # Utilities, API clients, helpers
├── stores/        # Zustand stores (one per domain)
└── types/         # Shared TypeScript type definitions
```

## Development Pipeline

```
Claude Code (iPhone) → GitHub PR → CI checks → Vercel preview → Test in Safari → Merge → Production
```

## Adding a Database

When your app needs persistence, add Supabase:

```bash
npm install @supabase/supabase-js
```

Set environment variables in Vercel:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

See `.env.example` for the template.

## PWA

The app is configured as a PWA out of the box:

- Web app manifest at `public/manifest.json`
- Service worker at `public/sw.js` (cache-first for static assets)
- iOS-specific meta tags in `index.html`
- "Add to Home Screen" ready on both iOS and Android

## License

MIT
