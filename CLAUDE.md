# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

**Inova Game** — a strategy game played in short "runs". The player spends a single
abstract resource, **Capacidade** (capacity: budget + time + team + org support +
energy), making trade-off decisions to turn a problem into an implemented innovation.
Every choice has a cost, a risk, and effects. Most runs are meant to end in failure;
progression lives in the player's learning, not in a character.

It is **not** built on a game engine — the game is a **state machine**. See the design
doc / architecture (v0.2) the project was scaffolded from. Content is in Portuguese.

## Commands

```bash
npm run dev          # Next.js dev server → http://localhost:3000
npm run build        # production build (also runs full TS type-check)
npm start            # serve the production build
npm run lint         # eslint (eslint-config-next, flat config)
npm test             # vitest run (engine unit tests)
npm run test:watch   # vitest watch mode
npx vitest run engine/gameEngine.test.ts   # run a single test file
```

Stack: Next.js 16 (App Router, Turbopack) · React 19 · TypeScript (strict) ·
Tailwind CSS v4 · Zustand 5 · Supabase JS 2 · Vitest 4. Import alias `@/*` → repo root
(no `src/` dir). Target deploy: Vercel.

## Architecture — the layering that matters

Data flows in one direction, and each layer only knows about the one below it:

```
React (app/, components/)  →  Zustand (store/)  →  Engine (engine/)  →  Content (data/)
                                                    Supabase (services/) ← store/UI (deferred)
```

- **`engine/` is pure TypeScript — it must never import React/Next.** This is the whole
  design: game rules are testable in isolation (see `engine/gameEngine.test.ts`).
  - `types.ts` — `Choice`, `GameContext`, `GameState`, `Outcome`, `RunResult`, `RunStatus`.
  - `gameEngine.ts` — `makeChoice(state, choice, rng)` is the core transition. Termination
    rules live here: `capacidade <= 0` → `fracasso`; `proximoContextoId === "FIM"` →
    `sucesso`. Also `createInitialState`, `getContextById`, `toRunResult`, `CAPACIDADE_INICIAL`.
  - `resolver.ts` — `resolveChoice` computes the `Outcome` (cost + effects + risk roll).
  - `rng.ts` — **the engine never calls `Math.random()`.** It takes an injected `Rng`
    (`createRng(seed)` = seedable mulberry32; `defaultRng()` for production). This is what
    makes runs deterministic in tests — always pass a seeded rng from tests.
- **`store/gameStore.ts`** — Zustand. Orchestration only: finds the current context/choice
  and delegates the calculation to `makeChoice`. No game rules here. Components read
  `useGameStore()` and call `choose(id)` / `resetRun()`.
- **`data/` + `lib/loadContent.ts`** — game content is JSON, no code changes to add it.
  `data/contextos/*.json` are the `GameContext`s driving the loop. `loadContent.ts`
  imports them statically (NOT via `fs` — content is consumed client-side) and aggregates
  them; **register each new context file in `contextModules` there.** `data/problemas|cartas|eventos|personas/`
  are empty buckets reserved by the architecture for future content.
- **`services/supabase/`** — **deferred stubs.** `client.ts` returns `null` when
  `NEXT_PUBLIC_SUPABASE_URL`/`ANON_KEY` are unset (copy `.env.local.example` →
  `.env.local` to enable); `runs.ts` is a typed no-op marked `TODO: wire Supabase`.

## Current state & scope

This is an **architecture scaffold**: the full structure and wiring exist and the loop is
playable end-to-end, but:
- **Content is placeholder** — only 2 sample contexts (`data/contextos/*.json`, marked
  `PLACEHOLDER`) exist to prove the loop. The real 8–12 contexts are not written yet.
- **Supabase is not connected** — stubs only, no credentials.
- Out of scope so far: real content, auth/Google login, ranking, styling/animations,
  Vercel deploy, multiplayer, deep decision trees, complex random events.

When adding real content, follow the `GameContext`/`Choice` shape in `engine/types.ts` and
keep all game logic in `engine/` (add tests there), never in components or the store.
