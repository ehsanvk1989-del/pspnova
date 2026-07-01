import type { ApiKey } from '../types';

export const apiKeys: ApiKey[] = [
  {
    id: 'key_live_01',
    label: 'Live key',
    publicKey: 'pnk_pub_live_7Qw3Rt9Zza',
    secretKey: 'pnk_sec_live_7Qw3Rt9ZaMk2Lp8Vn',
    status: 'active',
    createdAt: '2025-02-14T09:20:00.000Z',
    lastUsedAt: '2026-07-01T08:45:00.000Z',
  },
  {
    id: 'key_test_01',
    label: 'Test key',
    publicKey: 'pnk_pub_test_7Qw3Rt9Zza',
    secretKey: 'pnk_sec_test_7Qw3Rt9ZaHy5Bd1Cf',
    status: 'active',
    createdAt: '2025-02-14T09:20:00.000Z',
    lastUsedAt: '2026-06-30T22:10:00.000Z',
  },
];
