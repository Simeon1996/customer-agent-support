# Hazel — AI Customer-Support Agent (Live Demo)

Hazel is a fictional **AI customer-support agent** working the inbox for
**Marigold Coffee Co.**, an invented direct-to-consumer coffee brand. Open a
customer conversation and watch Hazel read the relevant systems, draft a
**fully-cited reply** (streamed token-by-token), report a **confidence score**
and a **disposition** (resolve it, or hand it to a human), and list the
**actions it took** — the way a real service agent (Intercom Fin, Zendesk AI
agents) does.

> **Everything here is fabricated.** There are no Shopify, Stripe, or Zendesk
> integrations, no API keys, no database, and no network calls leave the app.
> Marigold's customers, orders, charges, help-center articles, and past tickets
> are all invented but internally consistent, so Hazel can stitch sources
> together believably. It runs fully offline and returns the same results every
> time.

## Run it

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. That's the only setup — no environment variables.

## What to try

The inbox opens on a live conversation and Hazel starts drafting. Five
showcase tickets demonstrate the range:

1. **Where's my order?** — reads the Shopify order + carrier status + Help Center
   shipping policy → confident auto-resolve, shares live tracking.
2. **Charged twice** — reads the Stripe charge log + Billing FAQ → issues a
   **refund** and explains the posting window.
3. **Wrong grind** — reads the order + returns policy → creates an **exchange**
   and emails a prepaid **return label**.
4. **Pause my subscription** — reads the subscription record + policy →
   **pauses** it and keeps member pricing.
5. **Beans arrived stale** — reads the order + quality guarantee → recognizes a
   goodwill judgment call and **hands off to a human**.

Also worth a look:

- **Reply as the customer.** Type a follow-up in the composer (or pick a
  suggested one). Off-script messages fall back to a corpus search and still
  return a cited draft.
- **Send / Edit / Hand off.** Send Hazel's draft to resolve, tweak it inline
  first, or route it to a teammate.
- **Connections** — toggle a source off and re-open a conversation. Hazel drops
  that source's citations, **can't run any action it powered** (turn off Stripe
  and the refund disappears), and routes to a human when it's left unable to act.
- **⌘K / Ctrl-K** opens the command palette to jump to conversations, sources,
  and pages.
- **Insights** — a believable resolution feed with deflection and escalation
  rates, computed from session activity.

> Session state (the inbox, drafts, resolutions, connector toggles) lives in
> memory, so a hard browser refresh resets the demo.

## How it works

- **Mock corpus** — typed data in `lib/data/` (six sources, customers &
  teammates, ~25 cross-linked documents, an inbox of conversations, and five
  scripted scenarios with confidence, disposition, and actions).
- **Engine** — `lib/engine/` matches a customer message to a scenario or builds
  a fallback search, filters citations to enabled sources, renumbers `[[n]]`
  markers, drops actions whose source is disconnected, and decides whether Hazel
  can resolve or must hand off.
- **Real streaming** — `app/api/reply` streams the reply over a `ReadableStream`
  (NDJSON): `reading → tokens → citations → actions → disposition → followups →
  done`, so the network behaves like a live model while staying deterministic.
- **UI** — Next.js App Router + React + Tailwind, with a Zustand session store
  and the `cmdk` command palette.

## Design

A deliberately **warm, editorial** look — cream paper, terracotta accent,
Fraunces for headings and Inter for the UI — chosen because support is a human,
hospitable job, not a cold dashboard.

## Tech

Next.js · React · TypeScript · Tailwind CSS · Zustand · cmdk · motion · Fraunces
· Inter · Geist Mono.

```bash
npm test         # unit tests for the engine, store, renderer, and corpus
npm run build    # production build (includes type-check)
```
