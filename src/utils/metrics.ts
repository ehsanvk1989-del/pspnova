import type {
  Transaction,
  TransactionStatus,
  TransactionTimelineEntry,
} from '../types';

const COUNTS_KEY: TransactionStatus[] = [
  'succeeded',
  'failed',
  'pending',
  'cancelled',
  'refunded',
  'chargeback',
];

export interface DashboardMetrics {
  volume: number;
  counts: Record<TransactionStatus, number>;
  total: number;
  successRate: number;
}

/** Aggregate headline metrics from a single merchant's transactions. */
export function computeMetrics(transactions: Transaction[]): DashboardMetrics {
  const counts = Object.fromEntries(
    COUNTS_KEY.map((s) => [s, 0]),
  ) as Record<TransactionStatus, number>;

  let volume = 0;
  for (const txn of transactions) {
    counts[txn.status] += 1;
    if (txn.status === 'succeeded') volume += txn.amount;
  }

  const settled = counts.succeeded + counts.failed;
  const successRate = settled === 0 ? 0 : (counts.succeeded / settled) * 100;

  return { volume, counts, total: transactions.length, successRate };
}

export interface VolumePoint {
  date: string; // e.g. "Jun 20"
  volume: number;
  count: number;
}

/** Daily succeeded volume for the trailing `days` window. */
export function buildVolumeSeries(
  transactions: Transaction[],
  days = 14,
): VolumePoint[] {
  const today = new Date('2026-07-01T00:00:00.000Z');
  const buckets: VolumePoint[] = [];
  const index = new Map<string, VolumePoint>();

  for (let i = days - 1; i >= 0; i -= 1) {
    const d = new Date(today.getTime() - i * 86400000);
    const key = d.toISOString().slice(0, 10);
    const point: VolumePoint = {
      date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      volume: 0,
      count: 0,
    };
    buckets.push(point);
    index.set(key, point);
  }

  for (const txn of transactions) {
    if (txn.status !== 'succeeded') continue;
    const key = txn.createdAt.slice(0, 10);
    const point = index.get(key);
    if (point) {
      point.volume += txn.amount;
      point.count += 1;
    }
  }

  return buckets;
}

export interface StatusSlice {
  status: TransactionStatus;
  label: string;
  value: number;
  color: string;
}

const STATUS_COLORS: Record<TransactionStatus, string> = {
  succeeded: '#10b981',
  failed: '#ef4444',
  pending: '#f59e0b',
  cancelled: '#94a3b8',
  refunded: '#3b82f6',
  chargeback: '#b91c1c',
};

export function buildStatusDistribution(
  counts: Record<TransactionStatus, number>,
): StatusSlice[] {
  return COUNTS_KEY.map((status) => ({
    status,
    label: status.charAt(0).toUpperCase() + status.slice(1),
    value: counts[status],
    color: STATUS_COLORS[status],
  })).filter((slice) => slice.value > 0);
}

/**
 * Build a plausible event timeline for a transaction from its status.
 * All timestamps are derived from the transaction — nothing is real.
 */
export function buildTimeline(txn: Transaction): TransactionTimelineEntry[] {
  const created = new Date(txn.createdAt).getTime();
  const step = (mins: number) => new Date(created + mins * 60000).toISOString();

  const base: TransactionTimelineEntry[] = [
    { label: 'Payment initiated', timestamp: step(0), status: 'done' },
    { label: 'Payment method authorized', timestamp: step(1), status: 'done' },
  ];

  switch (txn.status) {
    case 'succeeded':
      return [
        ...base,
        { label: 'Payment captured', timestamp: step(2), status: 'done' },
        { label: 'Funds added to balance', timestamp: step(3), status: 'done' },
      ];
    case 'failed':
      return [
        base[0],
        { label: 'Authorization declined', timestamp: step(1), status: 'failed' },
      ];
    case 'pending':
      return [
        ...base,
        { label: 'Awaiting settlement', timestamp: step(2), status: 'current' },
        { label: 'Funds added to balance', timestamp: step(2), status: 'upcoming' },
      ];
    case 'cancelled':
      return [
        base[0],
        { label: 'Payment cancelled by customer', timestamp: step(1), status: 'failed' },
      ];
    case 'refunded':
      return [
        ...base,
        { label: 'Payment captured', timestamp: step(2), status: 'done' },
        { label: 'Refund issued', timestamp: step(120), status: 'done' },
      ];
    case 'chargeback':
      return [
        ...base,
        { label: 'Payment captured', timestamp: step(2), status: 'done' },
        { label: 'Chargeback filed', timestamp: step(2880), status: 'failed' },
      ];
    default:
      return base;
  }
}
