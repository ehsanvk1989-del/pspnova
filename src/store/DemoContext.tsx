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
  Merchant,
  PaymentLink,
  RiskAlert,
  Settlement,
  Transaction,
  Webhook,
} from '../types';
import { loadFromStorage, saveToStorage } from '../utils/storage';
import { merchants as seedMerchants, PRIMARY_MERCHANT_ID } from '../data/merchants';
import { transactions as seedTransactions } from '../data/transactions';
import { paymentLinks as seedPaymentLinks } from '../data/paymentLinks';
import { webhooks as seedWebhooks } from '../data/webhooks';
import { settlements as seedSettlements } from '../data/settlements';
import { apiKeys as seedApiKeys } from '../data/apiKeys';
import { riskAlerts as seedRiskAlerts } from '../data/riskAlerts';
import { activityLogs as seedActivityLogs } from '../data/activityLogs';

const seedBalance: Balance = {
  currency: 'USD',
  available: 128430.55,
  pending: 51940.1,
  settled: 80971.15,
  nextSettlementDate: '2026-07-03T00:00:00.000Z',
};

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
  // Merchants are static in the demo (no admin-side mutation in Phase 1).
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

  const currentMerchant = useMemo(
    () =>
      merchants.find((m) => m.id === PRIMARY_MERCHANT_ID) ?? merchants[0],
    [merchants],
  );

  const resetDemo = () => {
    setTransactions(seedTransactions);
    setPaymentLinks(seedPaymentLinks);
    setWebhooks(seedWebhooks);
    setSettlements(seedSettlements);
    setApiKeys(seedApiKeys);
    setRiskAlerts(seedRiskAlerts);
    setActivityLogs(seedActivityLogs);
    setBalance(seedBalance);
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
    currentMerchant,
    setTransactions,
    setPaymentLinks,
    setWebhooks,
    setSettlements,
    setApiKeys,
    setRiskAlerts,
    setActivityLogs,
    setBalance,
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
