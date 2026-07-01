# IMPLEMENTATION_PLAN.md — PayNova PSP

Build phase by phase. Each phase ends with a working `npm run dev` and a short
report. Do not start a phase before the previous one is approved.

## Phase 1 — Foundation, shell, placeholders, base UI
Scaffold the project and everything structural, with every page reachable as a
placeholder. No business logic yet.
Deliverables:
- Vite + React + TS + Tailwind + React Router project that runs.
- Design tokens (light fintech theme) in Tailwind config / index.css.
- UI primitives: Button, Input, Select, Card, Badge, Modal, Toast.
- Layout components: MerchantLayout, AdminLayout, CheckoutLayout, Sidebar, Header.
- All routes wired; every page a titled placeholder.
- `src/types/index.ts` with all shared types.
- `src/data/*` mock seed files populated with realistic data.
- `src/utils/` (format, ids, storage).
- `src/store/DemoContext.tsx` providing seed data + localStorage persistence.
- Working Login page (two buttons route to /dashboard and /admin).
Acceptance: app runs, every route renders, sidebar navigation works, context
provides seed data, no console errors.

## Phase 2 — Merchant core + public pages
Deliverables:
- Polished Landing page (hero, value prop, methods, benefits, API-first,
  dashboard preview, CTA to /login).
- Merchant Dashboard: metric cards (volume, succeeded, failed, pending, current /
  pending / settlement balance, success rate), payment-volume chart, status
  distribution chart, recent transactions table — all from context.
- Transactions page: DataTable with search (txn id / order id / email) and filters
  (status, currency, method).
- Transaction Details page: summary, customer info, method, timeline, webhook
  delivery status, risk score, metadata, refund-simulation button.
Acceptance: dashboard reflects seed data; filters work; details route resolves by id.

## Phase 3 — The critical flow (payment links + hosted checkout)
Deliverables:
- Payment Links page: form (amount, currency, order id, email, description,
  success url, cancel url) → generates pay_ id + /checkout/:paymentId, copyable,
  openable.
- Hosted Checkout page: merchant/amount/order/description, PaymentMethodSelector,
  disabled card placeholders, four simulation buttons, result screen, return button.
- Propagation: a simulated outcome creates/updates the transaction, creates a
  webhook log, updates dashboard metrics and balance — all via DemoContext +
  localStorage.
Acceptance: create link → open checkout → simulate → see it reflected everywhere.

## Phase 4 — Remaining merchant pages + admin panel
Deliverables:
- API Keys: public key, masked secret, status, created/last-used, copy /
  regenerate / disable (simulated).
- Webhooks: log table (event id, type, txn id, target url, http status, delivery
  status, retry count, created).
- Balance & Settlements: available / pending / settled / next settlement date;
  settlements table.
- Settings: business profile, webhook url, default currency, settlement bank
  account, notifications, checkout branding preview (all simulated).
- Admin Panel (/admin): platform metrics + merchants, transactions, risk alerts,
  webhook failures, settlement overview, activity log sections.
Acceptance: all pages populated from context; admin shows platform-wide data.

## Final Polish
Toasts on key actions, modals where useful, empty states, loading states,
responsive passes, visual refinement pass across all pages. No new features.
