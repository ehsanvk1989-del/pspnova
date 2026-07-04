import type { PaymentMethod, Transaction, TransactionStatus } from '../types';
import { merchants, PRIMARY_MERCHANT_ID } from './merchants';

// Deterministic seeded RNG so the initial seed is stable across reloads
// (before any mutation persists to localStorage).
function mulberry32(seed: number) {
  return function next() {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(20260701);
const pick = <T>(arr: T[]): T => arr[Math.floor(rand() * arr.length)];

const STATUSES: TransactionStatus[] = [
  'succeeded',
  'succeeded',
  'succeeded',
  'succeeded',
  'succeeded',
  'failed',
  'pending',
  'cancelled',
  'refunded',
  'chargeback',
];

const METHODS: PaymentMethod[] = [
  'card',
  'card',
  'card',
  'apple_pay',
  'google_pay',
  'bank_transfer',
  'crypto',
];

const FIRST_NAMES = [
  'Amelia', 'Liam', 'Sofia', 'Noah', 'Isabella', 'Omar', 'Mia', 'Lucas',
  'Layla', 'Ethan', 'Hannah', 'Yusuf', 'Grace', 'Leon', 'Nadia', 'Oliver',
  'Chloe', 'Daniel', 'Fatima', 'Marco',
];
const LAST_NAMES = [
  'Bennett', 'Fischer', 'Rossi', 'Khan', 'Novak', 'Andersson', 'Haddad',
  'Reyes', 'Weber', 'Silva', 'Osei', 'Lindqvist', 'Moreau', 'Sato', 'Ahmed',
];
const DESCRIPTIONS = [
  'Order checkout',
  'Subscription renewal',
  'Pro plan upgrade',
  'Marketplace purchase',
  'Event ticket',
  'Annual membership',
  'Digital download',
  'Consulting invoice',
];

function isoDaysAgo(daysAgo: number, hourOffset: number): string {
  const base = new Date('2026-07-01T12:00:00.000Z').getTime();
  const ms = base - daysAgo * 86400000 - hourOffset * 3600000;
  return new Date(ms).toISOString();
}

function buildTransaction(index: number): Transaction {
  // ~65% of transactions belong to the primary merchant, the rest are spread
  // across other merchants so the admin panel looks platform-wide.
  const merchant =
    rand() < 0.65
      ? merchants.find((m) => m.id === PRIMARY_MERCHANT_ID)!
      : pick(merchants);

  const status = pick(STATUSES);
  const method = pick(METHODS);
  const currency = merchant.currency;
  const amount = Math.round((rand() * 480 + 12) * 100) / 100;
  const first = pick(FIRST_NAMES);
  const last = pick(LAST_NAMES);
  const createdAt = isoDaysAgo(
    Math.floor(rand() * 29),
    Math.floor(rand() * 24),
  );
  const riskBase =
    status === 'chargeback' ? 70 : status === 'failed' ? 45 : 12;
  const riskScore = Math.min(
    98,
    riskBase + Math.floor(rand() * 25),
  );

  const seq = String(index).padStart(2, '0');
  return {
    // 36^5 offset guarantees a unique, fixed-width 6-char base36 token per index.
    id: `txn_${(60466176 + index * 7919).toString(36)}`,
    merchantId: merchant.id,
    merchantName: merchant.name,
    orderId: `ord_${88000 + index}`,
    amount,
    currency,
    status,
    method,
    customerEmail: `${first.toLowerCase()}.${last.toLowerCase()}@example.com`,
    customerName: `${first} ${last}`,
    description: pick(DESCRIPTIONS),
    riskScore,
    createdAt,
    updatedAt: createdAt,
    metadata: {
      channel: rand() < 0.5 ? 'web' : 'mobile',
      orderRef: `#${1000 + index}${seq}`,
    },
  };
}

export const transactions: Transaction[] = Array.from(
  { length: 55 },
  (_, i) => buildTransaction(i + 1),
).sort(
  (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
);
