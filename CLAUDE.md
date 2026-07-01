# CLAUDE.md — PayNova PSP (Frontend Demo)

This file is read on every Claude Code session. Follow it strictly.

## What this project is
PayNova PSP is a **frontend-only demo** that visually replicates a real Payment
Service Provider platform (Stripe / Adyen / Checkout.com quality). It exists for
live presentations, investor meetings, and technical demos. Nothing is real — all
PSP behavior is simulated with mock data, React state, and localStorage.

## ABSOLUTE RULES — never violate
- **Frontend only.** No backend, no server, ever.
- **No database.** No Supabase, Firebase, Prisma, SQLite, or any datastore.
- **No server frameworks.** No Express, no Node API routes, no serverless functions.
- **No real payment integration.** No banks, acquirers, card networks, crypto
  providers, or payment APIs. All payment outcomes are button-triggered simulations.
- **No real cardholder data.** Card fields are DISABLED placeholders only
  (e.g. `**** **** **** 4242`, expiry `12/30`, CVV `***`). Never collect, store,
  tokenize, or transmit card data.
- **No real authentication.** `/login` is visual only — two buttons that route
  into the app. No auth libraries, no tokens, no sessions.
- **No PCI-compliance claims** anywhere in UI or copy.
- **No new dependencies** beyond the approved stack without asking first.

## Tech stack (the only allowed dependencies)
- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router (v6)
- Recharts
- lucide-react (icons)
State: React `useState` + one React Context (`DemoContext`) + localStorage.
Do NOT add Redux, Zustand, React Query, axios, or a component library CLI.

## Commands
- Install: `npm install`
- Dev: `npm run dev`
- Build: `npm run build`
- Preview: `npm run preview`
The app must always run cleanly with `npm install && npm run dev`.
It must stay deployable to Vercel as a static SPA.

## Architecture / state model
- `DemoContext` is the SINGLE SOURCE OF TRUTH for transactions, payment links,
  webhooks, settlements, balance, API keys, merchants, risk alerts, activity.
- Seed data loads from `src/data/*`. On mutation, state updates in context AND
  persists to localStorage via `src/utils/storage.ts`.
- The critical flow (create link → checkout → simulate outcome) MUST propagate
  through context so transactions, webhooks, dashboard metrics, and balance all
  update together. No isolated page-local copies of shared data.

## Directory structure

```
src/
  main.tsx
  App.tsx
  index.css
  routes/
    AppRoutes.tsx
  layouts/
    MerchantLayout AdminLayout CheckoutLayout
  components/
    Sidebar Header MetricCard StatusBadge DataTable ChartCard EmptyState CopyButton Timeline PaymentMethodSelector
    ui/
      Button Input Select Card Badge Modal Toast
  pages/
    Landing.tsx Login.tsx
    merchant/
      Dashboard Transactions TransactionDetails PaymentLinks ApiKeys Webhooks Balance Settings
    checkout/
      Checkout.tsx
    admin/
      AdminPanel.tsx
  data/
    merchants transactions paymentLinks webhooks settlements apiKeys riskAlerts activityLogs
  store/
    DemoContext.tsx
  types/
    index.ts
  utils/
    format.ts ids.ts storage.ts
```

## Conventions
- TypeScript strict; explicit shared types in `src/types/index.ts`.
- Functional components + hooks only. Named exports for components.
- Tailwind utility classes; no CSS-in-JS. Design tokens in `index.css` / Tailwind config.
- Reusable primitives over copy-pasted markup. If a table/badge/card pattern
  repeats, extract it.
- IDs via `src/utils/ids.ts`: `txn_`, `pay_`, `evt_`, `set_`, `mer_`, `ord_`.
- Currency/date/masking via `src/utils/format.ts`.

## Design direction
Clean, modern, enterprise fintech. Light mode by default. Indigo/slate palette,
generous whitespace, subtle borders and shadows, rounded-lg cards, clear type
hierarchy. NOT childish, NOT neon, NOT crypto-casino, NOT a generic template.

## Phase discipline
Build phase by phase. Do the current phase's scope only, then stop and report.
Do not jump ahead to future phases. Phase prompts are in the repo as
`PHASE_1_PROMPT.md` … `PHASE_4_PROMPT.md`, `FINAL_POLISH_PROMPT.md`.
