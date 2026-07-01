# Phase 3 — The critical flow: payment links + hosted checkout

Read CLAUDE.md, PROJECT_BRIEF.md, IMPLEMENTATION_PLAN.md. Obey ABSOLUTE RULES.
This is the most important phase — the end-to-end simulated payment loop.

## Build
1. **Payment Links (/payment-links):** a form with amount, currency, order id,
   customer email, description, success url, cancel url. On submit, generate a
   fake `pay_xxxxxx` id and checkout URL `/checkout/pay_xxxxxx`, store the link in
   DemoContext, and show the generated link with a copy button (CopyButton) and an
   "Open checkout" action. List previously created links.
2. **Hosted Checkout (/checkout/:paymentId):** resolve the link from context.
   Show merchant name, amount, currency, order id, description, customer email, and
   a PaymentMethodSelector (Card, Apple Pay, Google Pay, Bank Transfer, Crypto).
   For card, render DISABLED placeholder fields only:
   `**** **** **** 4242`, expiry `12/30`, CVV `***`. Never collect real input.
   Four simulation buttons: Simulate Success, Simulate Failure, Simulate Pending,
   Cancel Payment. After a click, show a result screen (status + message) and a
   return-to-merchant button.

## Propagation (must work end-to-end)
When a simulation button is clicked, via DemoContext (persisted to localStorage):
- Create or update the corresponding Transaction with the chosen status/method.
- Create a Webhook log (payment.created plus the matching outcome event).
- Update dashboard metrics (volume, success rate, status counts) automatically
  because they derive from context.
- Update balance / pending balance appropriately for the outcome.

## Stop conditions
Create a link → open its checkout → simulate each outcome → confirm the
transaction list, webhook logs, dashboard metrics, and balance all reflect it.
Report and stop. Do not build API Keys / Webhooks page / Balance / Settings /
Admin yet (webhook *logs page* comes in Phase 4; here you only write the log data).
