import type { Settlement } from '../types';

export const settlements: Settlement[] = [
  {
    id: 'set_2026_001',
    amount: 42850.75,
    currency: 'USD',
    status: 'paid',
    bankAccount: '••••4021',
    createdAt: '2026-06-24T00:00:00.000Z',
    expectedArrival: '2026-06-26T00:00:00.000Z',
  },
  {
    id: 'set_2026_002',
    amount: 38120.4,
    currency: 'USD',
    status: 'paid',
    bankAccount: '••••4021',
    createdAt: '2026-06-27T00:00:00.000Z',
    expectedArrival: '2026-06-29T00:00:00.000Z',
  },
  {
    id: 'set_2026_003',
    amount: 51940.1,
    currency: 'USD',
    status: 'in_transit',
    bankAccount: '••••4021',
    createdAt: '2026-06-30T00:00:00.000Z',
    expectedArrival: '2026-07-02T00:00:00.000Z',
  },
  {
    id: 'set_2026_004',
    amount: 27310.0,
    currency: 'USD',
    status: 'pending',
    bankAccount: '••••4021',
    createdAt: '2026-07-01T00:00:00.000Z',
    expectedArrival: '2026-07-03T00:00:00.000Z',
  },
];
