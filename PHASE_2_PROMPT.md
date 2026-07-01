# Phase 2 — Merchant core + public pages

Read CLAUDE.md, PROJECT_BRIEF.md, IMPLEMENTATION_PLAN.md. Obey ABSOLUTE RULES.
Phase 1 is complete (scaffold, routing, layouts, UI primitives, DemoContext,
seed data). Build on it — reuse existing components and context; do not fork data.

## Build
1. **Landing page (/):** professional PSP marketing page — hero with value prop,
   supported payment methods, merchant benefits, API-first positioning, a
   dashboard preview visual, and a CTA button "Open Demo Dashboard" → /login.
   Clean fintech aesthetic consistent with the design tokens.
2. **Merchant Dashboard (/dashboard):** pull from DemoContext. Metric cards:
   total processed volume, successful/failed/pending payments, current balance,
   pending balance, settlement balance, transaction success rate. Add a
   payment-volume chart and a status-distribution chart (Recharts, wrapped in
   ChartCard). Add a recent-transactions table (reuse DataTable).
3. **Transactions (/transactions):** DataTable of all merchant transactions with
   columns per PROJECT_BRIEF. Search by transaction id / order id / customer
   email; filters for status, currency, payment method. Row action → details.
4. **Transaction Details (/transactions/:transactionId):** resolve by id from
   context. Sections: summary, customer info, payment method, payment timeline
   (Timeline component), webhook delivery status, risk score, metadata, and a
   refund-simulation button (simulated only — updates context state).

## Rules
- All data comes from DemoContext. Extract MetricCard / StatusBadge / DataTable /
  ChartCard / Timeline as reusable components if not already present.
- No backend, no real refund — the refund button mutates demo state only.

## Stop conditions
Dashboard reflects seed data; charts render; filters/search work; details route
resolves and shows a full transaction. Report and stop. Do not build Payment
Links or Checkout yet.
