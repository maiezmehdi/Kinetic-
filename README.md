# CyberShop 2026

A 2026 redesign concept of Royal Cyber's legacy CyberShop mobile commerce
platform — a portfolio / pitch prototype that reorganizes the ten features the
original already had around one coherent shopper journey, with 2026-era AI
layered on top.

> _"Bridge the gap between showroom and online purchasing."_

## Stack

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS v4** (tokens defined in `app/globals.css`)
- **framer-motion** for transitions and micro-interactions
- **lucide-react** for icons
- **Geist / Inter / JetBrains Mono** via `next/font`
- **Anthropic Claude** (`claude-sonnet-4-6`) for AI search + the in-store agent
- No database — mock catalog in `lib/`, cart state in React context (persisted
  to `localStorage`)

## Screens

| Route            | What it is                                                        |
| ---------------- | ----------------------------------------------------------------- |
| `/`              | Home — multimodal search, contextual in-store banner, AI feed     |
| `/search`        | AI search — streamed summary, refine chips, rich result cards     |
| `/product/[id]`  | Product detail — AR "view in your space", swatches, availability  |
| `/in-store`      | In-Store Mode — indoor map, barcode scanner, AI shopping agent    |
| `/checkout`      | Single-screen checkout — delivery/pickup toggle, Apple Pay        |
| `/confirmation`  | Order confirmation with a subtle success animation                |
| `/profile`       | Profile + AI style summary                                        |

## AI endpoints

- `POST /api/search` — `{ query, refinements }` → `{ summary, matches[] }`
- `POST /api/agent` — `{ messages[] }` → `{ reply }`

Both call Claude **only** from the server. If `ANTHROPIC_API_KEY` is absent or
Claude fails/returns unparseable output, they **silently fall back** to
deterministic keyword matching (`lib/search.ts`) — the demo never shows an
error screen and everything except live AI works offline.

## Getting started

```bash
npm install
cp .env.example .env.local   # optional — add ANTHROPIC_API_KEY for live AI
npm run dev                  # http://localhost:3000
```

Without a key, AI search and the agent run on the keyword fallback. Add a key
to `.env.local` (or Vercel project env) to light up live Claude responses.

## Deploy

Zero-config on **Vercel**. Set `ANTHROPIC_API_KEY` in the project's
Environment Variables to enable live AI; the build succeeds and the app is
fully usable without it.

## Design notes

Dark-mode-first "Cyber-Minimalism": obsidian surfaces, off-white text, and a
scarce Electric Cobalt accent reserved for primary actions and AI moments.
Test on a 390×844 viewport — this is a phone-first pitch. Motion respects
`prefers-reduced-motion`.
