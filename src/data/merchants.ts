import type { Merchant } from '../types';

// The first merchant is "the logged-in merchant" for the merchant-facing app.
export const PRIMARY_MERCHANT_ID = 'mer_100245';

export const merchants: Merchant[] = [
  {
    id: 'mer_100245',
    name: 'Lumen Retail Co.',
    email: 'payments@lumenretail.com',
    country: 'United States',
    status: 'active',
    createdAt: '2025-02-14T09:12:00.000Z',
    volume: 1284500,
    currency: 'USD',
    riskLevel: 'low',
  },
  {
    id: 'mer_100251',
    name: 'Northwind Travel',
    email: 'finance@northwindtravel.eu',
    country: 'Germany',
    status: 'active',
    createdAt: '2025-03-02T14:40:00.000Z',
    volume: 842300,
    currency: 'EUR',
    riskLevel: 'low',
  },
  {
    id: 'mer_100263',
    name: 'Halcyon Fitness',
    email: 'billing@halcyonfitness.co.uk',
    country: 'United Kingdom',
    status: 'active',
    createdAt: '2025-01-20T11:05:00.000Z',
    volume: 553900,
    currency: 'GBP',
    riskLevel: 'medium',
  },
  {
    id: 'mer_100288',
    name: 'Zephyr Digital',
    email: 'accounts@zephyrdigital.io',
    country: 'United States',
    status: 'active',
    createdAt: '2025-04-11T16:22:00.000Z',
    volume: 318700,
    currency: 'USD',
    riskLevel: 'low',
  },
  {
    id: 'mer_100294',
    name: 'Dune & Co. Trading',
    email: 'ops@duneandco.ae',
    country: 'United Arab Emirates',
    status: 'active',
    createdAt: '2025-05-06T08:30:00.000Z',
    volume: 476200,
    currency: 'AED',
    riskLevel: 'medium',
  },
  {
    id: 'mer_100302',
    name: 'Marigold Studios',
    email: 'hello@marigoldstudios.com',
    country: 'United States',
    status: 'pending',
    createdAt: '2026-06-18T13:15:00.000Z',
    volume: 12400,
    currency: 'USD',
    riskLevel: 'low',
  },
  {
    id: 'mer_100311',
    name: 'Orbit Commerce',
    email: 'risk@orbitcommerce.com',
    country: 'United States',
    status: 'suspended',
    createdAt: '2025-06-29T10:44:00.000Z',
    volume: 98600,
    currency: 'USD',
    riskLevel: 'high',
  },
];

export const primaryMerchant =
  merchants.find((m) => m.id === PRIMARY_MERCHANT_ID) ?? merchants[0];
