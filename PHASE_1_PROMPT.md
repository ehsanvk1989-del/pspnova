# Phase 1 — Foundation, shell, placeholders, base UI

Read CLAUDE.md and PROJECT_BRIEF.md first and obey all ABSOLUTE RULES
(frontend only; no backend, database, real auth, real payments, or card data).

## Goal
Scaffold the entire project so every route is reachable and the design system
exists, but with NO business logic yet. Placeholders only for page content.

## Do exactly this
1. Initialize Vite + React + TypeScript. Add Tailwind CSS, React Router v6,
   Recharts, and lucide-react. No other dependencies.
2. Configure Tailwind with a light fintech theme: indigo primary, slate neutrals,
   semantic colors for success/warning/danger/info. Set base typography, rounded-lg
   radius, subtle border/shadow tokens in tailwind.config + index.css.
3. Create shared types in `src/types/index.ts`: Transaction, PaymentLink, Webhook,
   Settlement, ApiKey, Merchant, RiskAlert, ActivityLog, Balance, plus the enums
   for status, currency, payment method, webhook event type, delivery status.
4. Create `src/utils/`: `ids.ts` (generators for txn_/pay_/evt_/set_/mer_/ord_),
   `format.ts` (currency, date, mask), `storage.ts` (typed localStorage load/save).
5. Create `src/data/*` seed files with realistic mock data: merchants,
   transactions (~40–60, mixed statuses/currencies/methods), paymentLinks,
   webhooks, settlements, apiKeys, riskAlerts, activityLogs. Use realistic IDs.
6. Create `src/store/DemoContext.tsx`: loads seed data (hydrating from localStorage
   if present), exposes state + setters, persists on change. Wrap the app.
7. Build UI primitives in `src/components/ui/`: Button, Input, Select, Card, Badge,
   Modal, Toast (+ a lightweight toast provider/hook).
8. Build layout: Sidebar (merchant + admin variants), Header, MerchantLayout,
   AdminLayout, CheckoutLayout.
9. Wire all routes in `src/routes/AppRoutes.tsx`:
   /  /login  /dashboard  /transactions  /transactions/:transactionId
   /payment-links  /api-keys  /webhooks  /balance  /settings
   /checkout/:paymentId  /admin
10. Every page is a titled placeholder inside its correct layout EXCEPT Login,
    which must actually work: "Continue as Merchant" → /dashboard,
    "Continue as PSP Admin" → /admin. Landing can be a simple placeholder with a
    CTA to /login.

## Stop conditions
- `npm install && npm run dev` runs with no console errors.
- Every route renders inside the right layout; sidebar navigation works.
- DemoContext provides seed data to the tree.
Do NOT build dashboards, tables with real logic, charts, or the checkout flow yet.
Report what you built and confirm all routes render, then stop.
