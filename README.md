# Five Wealths

An interactive study tool built around the five-wealth framework popularised by Sahil Bloom in _The 5 Types of Wealth_ (2025).

It does three things: **assess** your five channels with a 25-statement instrument, **explain** what each channel is and where its evidence is thin, and give you **eight working exercises** plus review rituals to run against the result.

---

## The design idea

The book's core argument is that life gets scored on one broken meter — money — and that the fix is a dimmer switch rather than an on/off switch. So the interface is a literal **five-channel mixing console**: five faders, one per wealth type, unlit until you complete the assessment, each with a Grow/Hold season control underneath.

Financial is deliberately the quiet slate colour in the palette. In this framework money is the enabler, not the headline.

---

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
```

| Script            | What it does                              |
| ----------------- | ----------------------------------------- |
| `npm run dev`     | Vite dev server with HMR                  |
| `npm run build`   | Production build to `dist/`               |
| `npm run preview` | Serve the production build locally        |
| `npm run lint`    | ESLint across `src/`                      |
| `npm run format`  | Prettier over `src/`                      |

Requires Node 20 or newer.

---

## Deploying to Vercel

The repo is Vercel-ready — `vercel.json` sets the framework preset, output directory, SPA rewrites and immutable asset caching.

**From the dashboard:** import the Git repo. Vercel detects Vite; the defaults it picks (`npm run build` → `dist`) already match. No environment variables needed.

**From the CLI:**

```bash
npm i -g vercel
vercel        # preview deployment
vercel --prod # production
```

The `rewrites` rule is the important part — without it, hard-refreshing `/learn/mental` returns a 404 because the server looks for a file at that path. The rule sends every unmatched request to `index.html` and lets React Router resolve it.

The same build works on Netlify, Cloudflare Pages or any static host; you just need the equivalent SPA fallback rule.

---

## Architecture

```
src/
├── main.jsx                  entry — mounts App, imports global CSS
├── App.jsx                   providers + router
├── routes.jsx                route table, lazy-loaded pages
│
├── data/                     all content, no JSX
│   ├── pillars.js            the five channels: definitions, sub-pillars, concepts, evidence
│   ├── questions.js          25 assessment statements + scale
│   ├── foundations.js        cross-cutting ideas
│   ├── critiques.js          where the framework is weakest
│   ├── rituals.js            monthly / quarterly / annual review prompts
│   └── exercises.js          exercise registry (slug → name → channel)
│
├── lib/                      framework-agnostic utilities
│   ├── storage.js            persistence adapter (see below)
│   ├── scoring.js            channel sums, totals, bands, weakest channel
│   ├── date.js               local-timezone ISO dates
│   └── id.js
│
├── store/                    single source of truth
│   ├── context.js            React context object, isolated for fast refresh
│   ├── initialState.js       shape + forward-compatible hydration
│   ├── reducer.js            all state transitions
│   ├── StoreProvider.jsx     load on mount, debounced save on change
│   ├── useStore.js
│   └── useScores.js          memoised derived scores
│
├── components/
│   ├── layout/               AppShell, NavBar, Footer
│   ├── ui/                   Button, Card, Chip, Field, Rating, Eyebrow, EmptyState
│   ├── console/              Console, Channel, Sparkline
│   ├── practice/             Matrix (shared 2×2), ExerciseIntro, ItemRow
│   └── ErrorBoundary.jsx
│
├── features/                 one folder per section of the app
│   ├── console/              landing page
│   ├── assessment/           25-statement flow
│   ├── learn/                channel panels + critique panel
│   ├── practice/             registry + 8 lazy-loaded exercises
│   └── review/               ritual prompts
│
└── styles/
    ├── tokens.css            colour, type, space, motion variables
    └── global.css            reset, layout, typography, shared primitives
```

### Content lives in `data/`, not in components

Every string a reader sees is in a data module. Adding a channel, rewording a statement or adding a critique is a data edit, not a component edit.

### Persistence is an adapter

Components never touch `localStorage`. They talk to `lib/storage.js`, which exposes an async `get`/`set`/`remove` interface backed by `localStorage`, and falls back to an in-memory map when storage is blocked (private browsing, sandboxed iframes) — the UI shows "NOT SAVED" in that case rather than silently losing work.

Swapping to a real backend means reimplementing those three methods. Nothing else changes. That's why they're async despite `localStorage` being synchronous.

### State is one reducer

All mutations go through `store/reducer.js`, and the whole tree is persisted under one key with a 500 ms debounce so typing into a textarea doesn't hammer storage. `hydrate()` merges saved state over the defaults, so adding a field later won't break existing saves.

### Code splitting

Every route and every exercise is `lazy()`-loaded. React, ReactDOM and Router are pinned to a `vendor` chunk. The initial payload is roughly 73 kB gzipped, and each exercise is 1–1.5 kB gzipped on demand.

### Styling

CSS custom properties for tokens, a small global stylesheet for shared primitives, CSS Modules for anything component-specific. No CSS framework — the console, the faders and the 2×2 plots are all hand-built, and a utility framework would have been more code, not less.

`prefers-reduced-motion` zeroes out the motion tokens at the `:root` level, so every transition in the app respects it without per-component handling.

---

## Accessibility

- Skip link to main content
- The faders are `role="meter"` with proper `aria-valuenow`/`min`/`max`
- The Likert scale is a real `radiogroup`; toggles report `aria-pressed`
- Save status is an `aria-live` region
- Visible focus rings, respected reduced-motion, and no colour-only signalling

---

## Privacy

Everything stays in the browser. There is no backend, no analytics and no network call other than the Google Fonts stylesheet. "Clear my data" in the footer wipes the store.

If you want to drop the last network dependency, self-host the three fonts and delete the `<link>` tags from `index.html`.

---

## A note on the content

The framework's structure — five wealth types, three pillars each, a guiding question per type — is factual and attributed to Sahil Bloom. **Every statement, prompt, gloss and piece of commentary in this app is original.** No text from the book is reproduced.

The `Read it critically` panel is deliberate. Two of the framework's headline citations deserve care: the Harvard Study of Adult Development finding is observational and drawn from a narrow mid-century cohort, and the familiar "$75,000" happiness plateau was revised by the 2023 Killingsworth–Kahneman–Mellers collaboration. Both are presented accordingly.

None of this is medical, financial or legal advice.
