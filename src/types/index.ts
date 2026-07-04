// Shared domain types for the PayNova PSP demo.
// Everything here describes MOCK data only — nothing is real.

export type TransactionStatus =
  | 'succeeded'
  | 'failed'
  | 'pending'
  | 'cancelled'
  | 'refunded'
  | 'chargeback';

export type Currency = 'USD' | 'EUR' | 'GBP' | 'AED';

export type PaymentMethod =
  | 'card'
  | 'apple_pay'
  | 'google_pay'
  | 'bank_transfer'
  | 'crypto';

export type WebhookEventType =
  | 'payment.created'
  | 'payment.succeeded'
  | 'payment.failed'
  | 'payment.refunded'
  | 'payment.chargeback';

export type DeliveryStatus = 'delivered' | 'failed' | 'pending' | 'retrying';

export type PaymentLinkStatus = 'active' | 'paid' | 'expired' | 'cancelled';

export type SettlementStatus = 'paid' | 'in_transit' | 'pending';

export type ApiKeyStatus = 'active' | 'disabled';

export type MerchantStatus = 'active' | 'suspended' | 'pending';

export type RiskLevel = 'low' | 'medium' | 'high';

export type RiskSeverity = 'low' | 'medium' | 'high' | 'critical';

export type RiskAlertType =
  | 'chargeback_ratio'
  | 'velocity'
  | 'high_risk_country'
  | 'card_testing'
  | 'account_change'
  | 'large_transaction';

export type ActivityEntityType =
  | 'merchant'
  | 'payment'
  | 'payment_link'
  | 'api_key'
  | 'webhook'
  | 'settlement'
  | 'risk_alert';

export interface Merchant {
  id: string; // mer_
  name: string;
  email: string;
  country: string;
  status: MerchantStatus;
  createdAt: string; // ISO
  volume: number; // lifetime processed volume (minor-unit-free, whole currency)
  currency: Currency;
  riskLevel: RiskLevel;
}

export interface TransactionTimelineEntry {
  label: string;
  timestamp: string; // ISO
  status: 'done' | 'current' | 'upcoming' | 'failed';
}

export interface Transaction {
  id: string; // txn_
  merchantId: string; // mer_
  merchantName: string;
  orderId: string; // ord_
  amount: number; // whole currency units
  currency: Currency;
  status: TransactionStatus;
  method: PaymentMethod;
  customerEmail: string;
  customerName: string;
  description: string;
  riskScore: number; // 0-100
  createdAt: string; // ISO
  updatedAt: string; // ISO
  paymentLinkId?: string; // pay_
  metadata?: Record<string, string>;
}

export interface PaymentLink {
  id: string; // pay_
  merchantId: string;
  amount: number;
  currency: Currency;
  orderId: string; // ord_
  customerEmail: string;
  description: string;
  successUrl: string;
  cancelUrl: string;
  status: PaymentLinkStatus;
  createdAt: string; // ISO
  checkoutUrl: string; // /checkout/pay_xxxx
  transactionId?: string; // txn_ once paid/simulated
}

export interface Webhook {
  id: string; // evt_
  eventType: WebhookEventType;
  transactionId: string; // txn_
  targetUrl: string;
  httpStatus: number;
  deliveryStatus: DeliveryStatus;
  retryCount: number;
  createdAt: string; // ISO
}

export interface Settlement {
  id: string; // set_
  merchantId: string; // mer_
  merchantName: string;
  amount: number;
  currency: Currency;
  status: SettlementStatus;
  bankAccount: string; // masked
  createdAt: string; // ISO
  expectedArrival: string; // ISO
}

export interface ApiKey {
  id: string;
  label: string;
  publicKey: string; // pnk_pub_...
  secretKey: string; // pnk_sec_... (masked in UI)
  status: ApiKeyStatus;
  createdAt: string; // ISO
  lastUsedAt: string | null; // ISO
}

export interface RiskAlert {
  id: string;
  merchantId: string;
  merchantName: string;
  transactionId?: string;
  severity: RiskSeverity;
  type: RiskAlertType;
  reason: string; // human-readable description
  createdAt: string; // ISO
  resolved: boolean;
}

export interface ActivityLog {
  id: string;
  actor: string; // merchant / admin / system
  action: string;
  entityType: ActivityEntityType;
  entityId: string;
  description: string;
  createdAt: string; // ISO
}

export interface Balance {
  currency: Currency;
  available: number;
  pending: number;
  settled: number;
  nextSettlementDate: string; // ISO
}

export interface NotificationSettings {
  paymentSucceeded: boolean;
  paymentFailed: boolean;
  payoutSent: boolean;
  weeklySummary: boolean;
}

export interface MerchantSettings {
  businessName: string;
  supportEmail: string;
  statementDescriptor: string;
  webhookUrl: string;
  defaultCurrency: Currency;
  bankAccount: string; // masked
  notifications: NotificationSettings;
  branding: {
    brandColor: string; // hex
    accentName: string;
  };
}
