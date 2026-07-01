# Final Polish

Read CLAUDE.md. Obey ABSOLUTE RULES. No new features, no new dependencies, no
backend. This pass improves feel and consistency only.

## Do
1. **Toasts:** confirm key actions (link created, key regenerated/disabled, refund
   simulated, settings saved, checkout outcome) with the Toast component.
2. **Modals:** use for confirmations where appropriate (e.g. regenerate/disable
   key, simulate refund).
3. **Empty states:** every table/list has a clean EmptyState when no data matches.
4. **Loading states:** add brief skeleton/spinner states where a short simulated
   delay improves realism (e.g. checkout processing before the result screen).
5. **Responsive:** verify sidebar/header, tables, cards, and checkout work on
   tablet and mobile widths; collapse the sidebar sensibly.
6. **Visual consistency:** unify spacing, card styling, badge colors, typography,
   and chart palettes across all pages so it reads as one product.
7. **QA pass:** no console errors; `npm run build` succeeds; every route works;
   the core flow still propagates correctly.

## Stop conditions
App looks presentation-ready and consistent, runs clean via
`npm install && npm run dev`, and builds for static deploy. Report a short
checklist of what was polished.
