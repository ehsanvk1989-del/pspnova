import type { Webhook } from '../types';
import { transactions } from './transactions';

const TARGET_URL = 'https://lumenretail.com/api/webhooks/paynova';

// Seed a webhook log from a representative slice of transactions so the
// Webhooks page (Phase 4) has history on first load.
export const webhooks: Webhook[] = transactions.slice(0, 22).flatMap((txn, i) => {
  const created: Webhook = {
    id: `evt_${(60466176 + i * 4).toString(36)}`,
    eventType: 'payment.created',
    transactionId: txn.id,
    targetUrl: TARGET_URL,
    httpStatus: 200,
    deliveryStatus: 'delivered',
    retryCount: 0,
    createdAt: txn.createdAt,
  };

  const outcomeMap = {
    succeeded: 'payment.succeeded',
    failed: 'payment.failed',
    refunded: 'payment.refunded',
    chargeback: 'payment.chargeback',
    pending: null,
    cancelled: null,
  } as const;

  const outcomeType = outcomeMap[txn.status];
  if (!outcomeType) return [created];

  // Vary delivery outcomes so the admin "Webhook failures" view has both
  // failed (5xx, exhausted retries) and retrying (429, mid-retry) records.
  const failed = i % 7 === 0;
  const retrying = !failed && i % 9 === 0;
  const outcome: Webhook = {
    id: `evt_${(60466176 + i * 4 + 1).toString(36)}`,
    eventType: outcomeType,
    transactionId: txn.id,
    targetUrl: TARGET_URL,
    httpStatus: failed ? 500 : retrying ? 429 : 200,
    deliveryStatus: failed ? 'failed' : retrying ? 'retrying' : 'delivered',
    retryCount: failed ? 3 : retrying ? 1 : 0,
    createdAt: txn.updatedAt,
  };
  return [created, outcome];
});
