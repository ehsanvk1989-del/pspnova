import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type {
  ActivityLog,
  ApiKey,
  Balance,
  Currency,
  Merchant,
  MerchantSettings,
  PaymentLink,
  PaymentLinkStatus,
  PaymentMethod,
  RiskAlert,
  Settlement,
  Transaction,
  TransactionStatus,
  Webhook,
  WebhookEventType,
} from '../types';
import { loadFromStorage, saveToStorage } from '../utils/storage';
import { evtId, ordId, payId, txnId } from '../utils/ids';
import { merchants as seedMerchants, PRIMARY_MERCHANT_ID } from '../data/merchants';
import { transactions as seedTransactions } from '../data/transactions';
import { paymentLinks as seedPaymentLinks } from '../data/paymentLinks';
import { webhooks as seedWebhooks } from '../data/webhooks';
import { settlements as seedSettlements } from '../data/settlements';
import { apiKeys as seedApiKeys } from '../data/apiKeys';
import { riskAlerts as seedRiskAlerts } from '../data/riskAlerts';
import { activityLogs as seedActivityLogs } from '../data/activityLogs';

const WEBHOOK_TARGET = 'https://lumenretail.com/api/webhooks/paynova';

const seedBalance: Balance = {
  currency: 'USD',
  available: 128430.55,
  pending: 51940.1,
  settled: 80971.15,
  nextSettlementDate: '2026-07-03T00:00:00.000Z',
};

const seedSettings: MerchantSettings = {
  businessName: 'Lumen Retail Co.',
  supportEmail: 'support@lumenretail.com',
  statementDescriptor: 'LUMEN RETAIL',
  webhookUrl: WEBHOOK_TARGET,
  defaultCurrency: 'USD',
  bankAccount: '••••4021',
  notifications: {
    paymentSucceeded: true,
    paymentFailed: true,
    payoutSent: true,
    weeklySummary: false,
  },
  branding: {
    brandColor: '#4f46e5',
    accentName: 'Indigo',
  },
};

/** The four outcomes a customer can trigger on the hosted checkout. */
export type SimulationOutcome = 'success' | 'failure' | 'pending' | 'cancel';

export interface NewPaymentLinkInput {
  amount: number;
  currency: Currency;
  orderId: string;
  customerEmail: string;
  description: string;
  successUrl: string;
  cancelUrl: string;
}

const OUTCOME_STATUS: Record<SimulationOutcome, TransactionStatus> = {
  success: 'succeeded',
  failure: 'failed',
  pending: 'pending',
  cancel: 'cancelled',
};

const OUTCOME_EVENT: Record<TransactionStatus, WebhookEventType | null> = {
  succeeded: 'payment.succeeded',
  failed: 'payment.failed',
  refunded: 'payment.refunded',
  chargeback: 'payment.chargeback',
  pending: null,
  cancelled: null,
};

const LINK_STATUS: Record<TransactionStatus, PaymentLinkStatus> = {
  succeeded: 'paid',
  refunded: 'paid',
  chargeback: 'paid',
  cancelled: 'cancelled',
  failed: 'active',
  pending: 'active',
};

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function nameFromEmail(email: string): string {
  const local = email.split('@')[0] ?? '';
  if (!local) return 'Guest Customer';
  return local
    .split(/[._-]/)
    .filter(Boolean)
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join(' ');
}

function riskFor(status: TransactionStatus): number {
  const base = status === 'failed' ? 42 : status === 'cancelled' ? 20 : 10;
  return Math.min(96, base + Math.floor(Math.random() * 18));
}

export interface DemoState {
  merchants: Merchant[];
  transactions: Transaction[];
  paymentLinks: PaymentLink[];
  webhooks: Webhook[];
  settlements: Settlement[];
  apiKeys: ApiKey[];
  riskAlerts: RiskAlert[];
  activityLogs: ActivityLog[];
  balance: Balance;
  settings: MerchantSettings;
}

export interface DemoContextValue extends DemoState {
  /** The merchant currently "logged in" to the merchant app. */
  currentMerchant: Merchant;
  setTransactions: React.Dispatch<React.SetStateAction<Transaction[]>>;
  setPaymentLinks: React.Dispatch<React.SetStateAction<PaymentLink[]>>;
  setWebhooks: React.Dispatch<React.SetStateAction<Webhook[]>>;
  setSettlements: React.Dispatch<React.SetStateAction<Settlement[]>>;
  setApiKeys: React.Dispatch<React.SetStateAction<ApiKey[]>>;
  setRiskAlerts: React.Dispatch<React.SetStateAction<RiskAlert[]>>;
  setActivityLogs: React.Dispatch<React.SetStateAction<ActivityLog[]>>;
  setBalance: React.Dispatch<React.SetStateAction<Balance>>;
  setSettings: React.Dispatch<React.SetStateAction<MerchantSettings>>;
  /** Create a payment link for the current merchant and return it. */
  createPaymentLink: (input: NewPaymentLinkInput) => PaymentLink;
  /**
   * Simulate a hosted-checkout outcome. Creates/updates the transaction,
   * writes webhook logs, updates the balance and the link, and returns the
   * resulting transaction. Nothing here is real.
   */
  simulatePaymentOutcome: (args: {
    link: PaymentLink;
    method: PaymentMethod;
    outcome: SimulationOutcome;
  }) => Transaction;
  resetDemo: () => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

function useStoredState<T>(key: string, seed: T) {
  const [state, setState] = useState<T>(() => loadFromStorage(key, seed));
  useEffect(() => {
    saveToStorage(key, state);
  }, [key, state]);
  return [state, setState] as const;
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const [merchants] = useState<Merchant[]>(seedMerchants);

  const [transactions, setTransactions] = useStoredState(
    'transactions',
    seedTransactions,
  );
  const [paymentLinks, setPaymentLinks] = useStoredState(
    'paymentLinks',
    seedPaymentLinks,
  );
  const [webhooks, setWebhooks] = useStoredState('webhooks', seedWebhooks);
  const [settlements, setSettlements] = useStoredState(
    'settlements',
    seedSettlements,
  );
  const [apiKeys, setApiKeys] = useStoredState('apiKeys', seedApiKeys);
  const [riskAlerts, setRiskAlerts] = useStoredState('riskAlerts', seedRiskAlerts);
  const [activityLogs, setActivityLogs] = useStoredState(
    'activityLogs',
    seedActivityLogs,
  );
  const [balance, setBalance] = useStoredState('balance', seedBalance);
  const [settings, setSettings] = useStoredState('settings', seedSettings);

  const currentMerchant = useMemo(
    () => merchants.find((m) => m.id === PRIMARY_MERCHANT_ID) ?? merchants[0],
    [merchants],
  );

  const createPaymentLink = (input: NewPaymentLinkInput): PaymentLink => {
    const id = payId();
    const link: PaymentLink = {
      id,
      merchantId: currentMerchant.id,
      amount: round2(input.amount),
      currency: input.currency,
      orderId: input.orderId.trim() || ordId(),
      customerEmail: input.customerEmail.trim(),
      description: input.description.trim(),
      successUrl: input.successUrl.trim(),
      cancelUrl: input.cancelUrl.trim(),
      status: 'active',
      createdAt: new Date().toISOString(),
      checkoutUrl: `/checkout/${id}`,
    };
    setPaymentLinks((prev) => [link, ...prev]);
    setActivityLogs((prev) => [
      {
        id: `act_${id}`,
        actor: currentMerchant.id,
        action: 'Payment link created',
        entityType: 'payment_link',
        entityId: id,
        description: `Created a ${input.currency} ${round2(input.amount)} payment link`,
        createdAt: link.createdAt,
      },
      ...prev,
    ]);
    return link;
  };

  const simulatePaymentOutcome = ({
    link,
    method,
    outcome,
  }: {
    link: PaymentLink;
    method: PaymentMethod;
    outcome: SimulationOutcome;
  }): Transaction => {
    const status = OUTCOME_STATUS[outcome];
    const now = new Date();
    const nowIso = now.toISOString();

    const existingId = link.transactionId;
    const id = existingId ?? txnId();

    const txn: Transaction = {
      id,
      merchantId: currentMerchant.id,
      merchantName: currentMerchant.name,
      orderId: link.orderId,
      amount: link.amount,
      currency: link.currency,
      status,
      method,
      customerEmail: link.customerEmail || 'guest@example.com',
      customerName: nameFromEmail(link.customerEmail),
      description: link.description || 'Hosted checkout payment',
      riskScore: riskFor(status),
      createdAt: nowIso,
      updatedAt: nowIso,
      paymentLinkId: link.id,
      metadata: { channel: 'checkout', orderRef: link.orderId },
    };

    // Create or update the transaction.
    setTransactions((prev) => {
      const idx = prev.findIndex((t) => t.id === id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], ...txn, createdAt: copy[idx].createdAt };
        return copy;
      }
      return [txn, ...prev];
    });

    // Write webhook logs: always payment.created, plus the outcome event.
    const events: Webhook[] = [
      {
        id: evtId(),
        eventType: 'payment.created',
        transactionId: id,
        targetUrl: WEBHOOK_TARGET,
        httpStatus: 200,
        deliveryStatus: 'delivered',
        retryCount: 0,
        createdAt: nowIso,
      },
    ];
    const outcomeEvent = OUTCOME_EVENT[status];
    if (outcomeEvent) {
      events.push({
        id: evtId(),
        eventType: outcomeEvent,
        transactionId: id,
        targetUrl: WEBHOOK_TARGET,
        httpStatus: 200,
        deliveryStatus: 'delivered',
        retryCount: 0,
        createdAt: new Date(now.getTime() + 1000).toISOString(),
      });
    }
    // Prepend newest-first (outcome after created chronologically).
    setWebhooks((prev) => [...events.reverse(), ...prev]);

    // Update balance: successful funds enter the pending balance.
    if (status === 'succeeded' && link.currency === balance.currency) {
      setBalance((prev) => ({ ...prev, pending: round2(prev.pending + link.amount) }));
    }

    // Update the link's status + attach the transaction.
    setPaymentLinks((prev) =>
      prev.map((l) =>
        l.id === link.id
          ? { ...l, status: LINK_STATUS[status], transactionId: id }
          : l,
      ),
    );

    return txn;
  };

  const resetDemo = () => {
    setTransactions(seedTransactions);
    setPaymentLinks(seedPaymentLinks);
    setWebhooks(seedWebhooks);
    setSettlements(seedSettlements);
    setApiKeys(seedApiKeys);
    setRiskAlerts(seedRiskAlerts);
    setActivityLogs(seedActivityLogs);
    setBalance(seedBalance);
    setSettings(seedSettings);
  };

  const value: DemoContextValue = {
    merchants,
    transactions,
    paymentLinks,
    webhooks,
    settlements,
    apiKeys,
    riskAlerts,
    activityLogs,
    balance,
    settings,
    currentMerchant,
    setTransactions,
    setPaymentLinks,
    setWebhooks,
    setSettlements,
    setApiKeys,
    setRiskAlerts,
    setActivityLogs,
    setBalance,
    setSettings,
    createPaymentLink,
    simulatePaymentOutcome,
    resetDemo,
  };

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useDemo(): DemoContextValue {
  const ctx = useContext(DemoContext);
  if (!ctx) {
    throw new Error('useDemo must be used within a DemoProvider');
  }
  return ctx;
}
