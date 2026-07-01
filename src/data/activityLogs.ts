import type { ActivityLog } from '../types';

export const activityLogs: ActivityLog[] = [
  {
    id: 'act_5001',
    actor: 'system',
    action: 'Settlement paid',
    target: 'set_2026_002 → ••••4021',
    createdAt: '2026-06-29T00:05:00.000Z',
  },
  {
    id: 'act_5002',
    actor: 'mer_100245',
    action: 'API key rotated',
    target: 'pnk_pub_live_7Qw3Rt9',
    createdAt: '2026-06-28T15:30:00.000Z',
  },
  {
    id: 'act_5003',
    actor: 'admin',
    action: 'Merchant suspended',
    target: 'mer_100311 (Orbit Commerce)',
    createdAt: '2026-06-29T10:44:00.000Z',
  },
  {
    id: 'act_5004',
    actor: 'system',
    action: 'Webhook delivery failed',
    target: 'evt_7d92aa → HTTP 500',
    createdAt: '2026-06-30T07:18:00.000Z',
  },
  {
    id: 'act_5005',
    actor: 'mer_100251',
    action: 'Payout account updated',
    target: 'mer_100251 (Northwind Travel)',
    createdAt: '2026-06-27T13:02:00.000Z',
  },
  {
    id: 'act_5006',
    actor: 'system',
    action: 'Risk alert raised',
    target: 'risk_9001 (high)',
    createdAt: '2026-06-30T18:20:00.000Z',
  },
];
