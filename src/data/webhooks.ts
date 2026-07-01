import type { Webhook } from '../types';
import { transactions } from './transactions';

const TARGET_URL = 'https://lumenretail.com/api/webhooks/paynova';

// Seed a webhook log from a representative slice of transactions so the
// Webhooks page (Phase 4) has history on first load.
export const webhooks: Webhook[] = transactions.slice(0, 22).flatMap((txn, i) => {
  const created: Webhook = {
    id: `evt_${(i * 3301).toString(36).slice(0, 6).padEnd(6, '0')}`,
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

  const failedDelivery = i % 7 === 0;
  const outcome: Webhook = {
    id: `evt_${(i * 6607 + 13).toString(36).slice(0, 6).padEnd(6, '0')}`,
    eventType: outcomeType,
    transactionId: txn.id,
    targetUrl: TARGET_URL,
    httpStatus: failedDelivery ? 500 : 200,
    deliveryStatus: failedDelivery ? 'failed' : 'delivered',
    retryCount: failedDelivery ? 3 : 0,
    createdAt: txn.updatedAt,
  };
  return [created, outcome];
});
