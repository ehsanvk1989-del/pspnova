import type { RiskAlert } from '../types';

export const riskAlerts: RiskAlert[] = [
  {
    id: 'risk_9001',
    merchantId: 'mer_100311',
    merchantName: 'Orbit Commerce',
    transactionId: 'txn_0c1f2a',
    level: 'high',
    reason: 'Elevated chargeback ratio (3.2%) over trailing 7 days',
    createdAt: '2026-06-30T18:20:00.000Z',
    resolved: false,
  },
  {
    id: 'risk_9002',
    merchantId: 'mer_100294',
    merchantName: 'Dune & Co. Trading',
    level: 'medium',
    reason: 'Unusual cross-border volume spike',
    createdAt: '2026-06-29T11:05:00.000Z',
    resolved: false,
  },
  {
    id: 'risk_9003',
    merchantId: 'mer_100263',
    merchantName: 'Halcyon Fitness',
    transactionId: 'txn_0d4e77',
    level: 'medium',
    reason: 'Multiple failed authorizations from a single card fingerprint',
    createdAt: '2026-06-28T09:40:00.000Z',
    resolved: true,
  },
  {
    id: 'risk_9004',
    merchantId: 'mer_100245',
    merchantName: 'Lumen Retail Co.',
    level: 'low',
    reason: 'New payout bank account added',
    createdAt: '2026-06-26T14:12:00.000Z',
    resolved: true,
  },
];
