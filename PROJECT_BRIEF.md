# PROJECT_BRIEF.md — PayNova PSP

## Summary
A polished, interactive, frontend-only demo of a Payment Service Provider (PSP)
platform. It looks and feels like a production fintech SaaS product but processes
nothing real. Purpose: live demos, product discussions, investor meetings,
internal reviews.

## Three perspectives
1. **Merchant** — a business using the PSP. Access to dashboard, transactions,
   payment links, API keys, webhooks, balance/settlements, settings.
2. **Customer** — opens a hosted checkout page and completes a *simulated*
   payment (no real data entry).
3. **PSP Admin** — internal operator. Views all merchants, all transactions,
   platform metrics, risk alerts, webhook failures, settlements, activity.

## The core demo flow (most important feature)
1. Merchant opens Payment Links and creates a mock link.
2. System generates a fake `pay_xxxxxx` ID and checkout URL `/checkout/pay_xxxxxx`.
3. Merchant opens the checkout URL.
4. Customer sees a hosted checkout (merchant name, amount, order, description,
   payment-method selector, disabled card placeholders).
5. Customer clicks a simulation button: **Simulate Success / Failure / Pending /
   Cancel**.
6. A result screen appears with status and a return-to-merchant button.
7. The outcome propagates: transaction appears/updates in the list, a webhook log
   is created, dashboard metrics shift, balance/pending balance updates.

This loop must feel real and work end-to-end.

## Data domain (mock)
Merchants, Transactions, Payment Links, Webhooks, Settlements, API Keys, Risk
Alerts, Activity Logs, Balance. Rich enough that dashboards look active on first
load (~40–60 seed transactions across mixed statuses, currencies, methods).

- Statuses: succeeded, failed, pending, cancelled, refunded, chargeback
- Currencies: USD, EUR, GBP, AED
- Methods: card, apple_pay, google_pay, bank_transfer, crypto
- Webhook events: payment.created / .succeeded / .failed / .refunded / .chargeback
- Example IDs: txn_9x82k1, pay_4f72ab, evt_7d92aa, set_2026_001, mer_100245, ord_88291

## Success criteria
- Looks like a real PSP; easy to present live.
- Full merchant flow works; hosted checkout simulation works end-to-end.
- Professional admin panel with realistic mock data.
- No backend, no real payments, no real card data.
- Runs with `npm install && npm run dev`; deployable to Vercel as a static SPA.

## Hard constraints
Frontend only. No backend / database / Supabase / Firebase / server / real auth /
real payment processing / real PSP integration / real cardholder data / PCI claims.
