import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Building2,
  DollarSign,
  TrendingUp,
  XCircle,
  UserCheck,
  UserX,
  Webhook as WebhookIcon,
  ShieldAlert,
  Banknote,
  Search,
  X,
  Info,
} from 'lucide-react';
import { useDemo } from '../../store/DemoContext';
import { useToast } from '../../components/ui/Toast';
import { MetricCard } from '../../components/MetricCard';
import { Card, CardHeader } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Button } from '../../components/ui/Button';
import { DataTable, type Column } from '../../components/DataTable';
import { StatusBadge } from '../../components/StatusBadge';
import {
  formatCompactCurrency,
  formatCurrency,
  formatDate,
  formatDateTime,
  formatMethod,
  formatNumber,
  formatPercent,
} from '../../utils/format';
import type {
  ActivityLog,
  Merchant,
  RiskAlert,
  Settlement,
  Transaction,
  Webhook,
} from '../../types';

function Section({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      {children}
    </section>
  );
}

function humanize(value: string): string {
  return value
    .split('_')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

const STATUS_OPTIONS = [
  { label: 'All statuses', value: '' },
  { label: 'Succeeded', value: 'succeeded' },
  { label: 'Failed', value: 'failed' },
  { label: 'Pending', value: 'pending' },
  { label: 'Cancelled', value: 'cancelled' },
  { label: 'Refunded', value: 'refunded' },
  { label: 'Chargeback', value: 'chargeback' },
];
const CURRENCY_OPTIONS = [
  { label: 'All currencies', value: '' },
  { label: 'USD', value: 'USD' },
  { label: 'EUR', value: 'EUR' },
  { label: 'GBP', value: 'GBP' },
  { label: 'AED', value: 'AED' },
];
const METHOD_OPTIONS = [
  { label: 'All methods', value: '' },
  { label: 'Card', value: 'card' },
  { label: 'Apple Pay', value: 'apple_pay' },
  { label: 'Google Pay', value: 'google_pay' },
  { label: 'Bank Transfer', value: 'bank_transfer' },
  { label: 'Crypto', value: 'crypto' },
];

const TXN_LIMIT = 50;

export function AdminPanel() {
  const { toast } = useToast();
  const { hash } = useLocation();
  const {
    merchants,
    transactions,
    webhooks,
    riskAlerts,
    settlements,
    activityLogs,
  } = useDemo();

  // Scroll to the section referenced by the sidebar hash links.
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [hash]);

  // Per-merchant derived stats (count + succeeded volume) from context.
  const merchantStats = useMemo(() => {
    const map = new Map<string, { count: number; volume: number }>();
    for (const t of transactions) {
      const s = map.get(t.merchantId) ?? { count: 0, volume: 0 };
      s.count += 1;
      if (t.status === 'succeeded') s.volume += t.amount;
      map.set(t.merchantId, s);
    }
    return map;
  }, [transactions]);

  // Map transaction id -> merchant name so webhooks can show a merchant.
  const txnMerchant = useMemo(() => {
    const map = new Map<string, string>();
    for (const t of transactions) map.set(t.id, t.merchantName);
    return map;
  }, [transactions]);

  const metrics = useMemo(() => {
    const succeeded = transactions.filter((t) => t.status === 'succeeded');
    const volume = succeeded.reduce((sum, t) => sum + t.amount, 0);
    const failed = transactions.filter((t) => t.status === 'failed').length;
    const currencies = new Set(transactions.map((t) => t.currency));
    return {
      volume,
      mixedCurrency: currencies.size > 1,
      revenue: volume * 0.025,
      failedRate:
        transactions.length === 0 ? 0 : (failed / transactions.length) * 100,
      active: merchants.filter((m) => m.status === 'active').length,
      suspended: merchants.filter((m) => m.status === 'suspended').length,
      webhookFailures: webhooks.filter(
        (w) => w.deliveryStatus === 'failed' || w.deliveryStatus === 'retrying',
      ).length,
      openRisks: riskAlerts.filter((r) => !r.resolved).length,
      pendingSettlements: settlements.filter((s) => s.status !== 'paid').length,
    };
  }, [transactions, merchants, webhooks, riskAlerts, settlements]);

  // ---- Transactions filters ----
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('');
  const [currency, setCurrency] = useState('');
  const [method, setMethod] = useState('');
  const [merchantId, setMerchantId] = useState('');

  const merchantOptions = useMemo(
    () => [
      { label: 'All merchants', value: '' },
      ...merchants.map((m) => ({ label: m.name, value: m.id })),
    ],
    [merchants],
  );

  const sortedTxns = useMemo(
    () =>
      [...transactions].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      ),
    [transactions],
  );

  const filteredTxns = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sortedTxns.filter((t) => {
      if (status && t.status !== status) return false;
      if (currency && t.currency !== currency) return false;
      if (method && t.method !== method) return false;
      if (merchantId && t.merchantId !== merchantId) return false;
      if (q) {
        const hay = `${t.id} ${t.orderId} ${t.customerEmail}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [sortedTxns, query, status, currency, method, merchantId]);

  const hasFilters = query || status || currency || method || merchantId;
  const clearFilters = () => {
    setQuery('');
    setStatus('');
    setCurrency('');
    setMethod('');
    setMerchantId('');
  };

  const webhookFailures = useMemo(
    () =>
      webhooks
        .filter(
          (w) => w.deliveryStatus === 'failed' || w.deliveryStatus === 'retrying',
        )
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        ),
    [webhooks],
  );

  const sortedRisks = useMemo(
    () =>
      [...riskAlerts].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      ),
    [riskAlerts],
  );

  const sortedActivity = useMemo(
    () =>
      [...activityLogs].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      ),
    [activityLogs],
  );

  // ---- Columns ----
  const merchantColumns: Column<Merchant>[] = [
    {
      key: 'merchant',
      header: 'Merchant',
      render: (m) => (
        <div className="flex flex-col">
          <span className="font-medium text-slate-800">{m.name}</span>
          <span className="id-chip w-fit">{m.id}</span>
        </div>
      ),
    },
    { key: 'email', header: 'Email', render: (m) => <span className="text-slate-600">{m.email}</span> },
    { key: 'status', header: 'Status', render: (m) => <StatusBadge status={m.status} /> },
    { key: 'currency', header: 'Currency', render: (m) => <span className="text-slate-600">{m.currency}</span> },
    { key: 'created', header: 'Created', render: (m) => <span className="text-slate-500">{formatDate(m.createdAt)}</span> },
    {
      key: 'txns',
      header: 'Txns',
      align: 'right',
      render: (m) => (
        <span className="text-slate-700">
          {formatNumber(merchantStats.get(m.id)?.count ?? 0)}
        </span>
      ),
    },
    {
      key: 'volume',
      header: 'Demo volume',
      align: 'right',
      render: (m) => (
        <span className="font-medium text-slate-900">
          {formatCompactCurrency(merchantStats.get(m.id)?.volume ?? 0, m.currency)}
        </span>
      ),
    },
    {
      key: 'action',
      header: '',
      align: 'right',
      render: (m) => (
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            toast({
              title: 'Merchant detail',
              description: `Drill-down for ${m.name} is a demo placeholder.`,
              tone: 'info',
            })
          }
        >
          View
        </Button>
      ),
    },
  ];

  const txnColumns: Column<Transaction>[] = [
    { key: 'id', header: 'Transaction', render: (t) => <span className="id-chip">{t.id}</span> },
    { key: 'merchant', header: 'Merchant', render: (t) => <span className="text-slate-700">{t.merchantName}</span> },
    { key: 'order', header: 'Order', render: (t) => <span className="text-slate-600">{t.orderId}</span> },
    { key: 'email', header: 'Customer', render: (t) => <span className="text-slate-600">{t.customerEmail}</span> },
    {
      key: 'amount',
      header: 'Amount',
      align: 'right',
      render: (t) => <span className="font-medium text-slate-900">{formatCurrency(t.amount, t.currency)}</span>,
    },
    { key: 'currency', header: 'Cur.', render: (t) => <span className="text-slate-600">{t.currency}</span> },
    { key: 'method', header: 'Method', render: (t) => <span className="text-slate-600">{formatMethod(t.method)}</span> },
    { key: 'status', header: 'Status', render: (t) => <StatusBadge status={t.status} /> },
    { key: 'date', header: 'Created', align: 'right', render: (t) => <span className="text-slate-500">{formatDateTime(t.createdAt)}</span> },
  ];

  const riskColumns: Column<RiskAlert>[] = [
    { key: 'id', header: 'Alert', render: (r) => <span className="id-chip">{r.id}</span> },
    { key: 'merchant', header: 'Merchant', render: (r) => <span className="text-slate-700">{r.merchantName}</span> },
    { key: 'severity', header: 'Severity', render: (r) => <StatusBadge status={r.severity} dot={false} /> },
    { key: 'type', header: 'Type', render: (r) => <span className="text-slate-600">{humanize(r.type)}</span> },
    {
      key: 'txn',
      header: 'Transaction',
      render: (r) => (r.transactionId ? <span className="id-chip">{r.transactionId}</span> : <span className="text-slate-400">—</span>),
    },
    {
      key: 'reason',
      header: 'Description',
      render: (r) => (
        <span className="block max-w-[280px] truncate text-slate-600" title={r.reason}>
          {r.reason}
        </span>
      ),
    },
    { key: 'created', header: 'Created', align: 'right', render: (r) => <span className="text-slate-500">{formatDate(r.createdAt)}</span> },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.resolved ? 'delivered' : 'pending'} /> },
  ];

  const failureColumns: Column<Webhook>[] = [
    { key: 'event', header: 'Event', render: (w) => <span className="id-chip">{w.id}</span> },
    { key: 'merchant', header: 'Merchant', render: (w) => <span className="text-slate-700">{txnMerchant.get(w.transactionId) ?? '—'}</span> },
    { key: 'txn', header: 'Transaction', render: (w) => <span className="id-chip">{w.transactionId}</span> },
    { key: 'type', header: 'Event type', render: (w) => <span className="font-mono text-xs text-slate-700">{w.eventType}</span> },
    {
      key: 'url',
      header: 'Target URL',
      render: (w) => <span className="block max-w-[200px] truncate text-xs text-slate-500" title={w.targetUrl}>{w.targetUrl}</span>,
    },
    { key: 'http', header: 'HTTP', align: 'center', render: (w) => <span className="font-medium text-danger-600">{w.httpStatus}</span> },
    { key: 'retries', header: 'Retries', align: 'center', render: (w) => <span className="text-slate-600">{w.retryCount}</span> },
    { key: 'delivery', header: 'Delivery', render: (w) => <StatusBadge status={w.deliveryStatus} /> },
    { key: 'created', header: 'Created', align: 'right', render: (w) => <span className="text-slate-500">{formatDateTime(w.createdAt)}</span> },
  ];

  const settlementColumns: Column<Settlement>[] = [
    { key: 'id', header: 'Settlement', render: (s) => <span className="id-chip">{s.id}</span> },
    { key: 'merchant', header: 'Merchant', render: (s) => <span className="text-slate-700">{s.merchantName}</span> },
    {
      key: 'amount',
      header: 'Amount',
      align: 'right',
      render: (s) => <span className="font-medium text-slate-900">{formatCurrency(s.amount, s.currency)}</span>,
    },
    { key: 'currency', header: 'Cur.', render: (s) => <span className="text-slate-600">{s.currency}</span> },
    { key: 'status', header: 'Status', render: (s) => <StatusBadge status={s.status} /> },
    { key: 'bank', header: 'Bank', render: (s) => <span className="font-mono text-xs text-slate-600">{s.bankAccount}</span> },
    { key: 'created', header: 'Created', align: 'right', render: (s) => <span className="text-slate-500">{formatDate(s.createdAt)}</span> },
    { key: 'arrival', header: 'Expected arrival', align: 'right', render: (s) => <span className="text-slate-500">{formatDate(s.expectedArrival)}</span> },
  ];

  const activityColumns: Column<ActivityLog>[] = [
    { key: 'id', header: 'Activity', render: (a) => <span className="id-chip">{a.id}</span> },
    { key: 'actor', header: 'Actor', render: (a) => <span className="font-mono text-xs text-slate-600">{a.actor}</span> },
    { key: 'action', header: 'Action', render: (a) => <span className="font-medium text-slate-800">{a.action}</span> },
    { key: 'entityType', header: 'Entity', render: (a) => <span className="text-slate-600">{humanize(a.entityType)}</span> },
    { key: 'entityId', header: 'Entity ID', render: (a) => <span className="id-chip">{a.entityId}</span> },
    {
      key: 'description',
      header: 'Description',
      render: (a) => (
        <span className="block max-w-[280px] truncate text-slate-600" title={a.description}>
          {a.description}
        </span>
      ),
    },
    { key: 'created', header: 'Created', align: 'right', render: (a) => <span className="text-slate-500">{formatDateTime(a.createdAt)}</span> },
  ];

  return (
    <div className="space-y-6">
      {/* Overview metrics */}
      <Section id="overview">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
          <MetricCard label="Total merchants" value={formatNumber(merchants.length)} icon={Building2} />
          <MetricCard label="Active merchants" value={formatNumber(metrics.active)} icon={UserCheck} />
          <MetricCard label="Suspended merchants" value={formatNumber(metrics.suspended)} icon={UserX} />
          <MetricCard
            label="Demo volume"
            value={formatCompactCurrency(metrics.volume, 'USD')}
            icon={DollarSign}
            hint={metrics.mixedCurrency ? 'mixed currencies (see note)' : 'processed across platform'}
          />
          <MetricCard
            label="Platform revenue"
            value={formatCompactCurrency(metrics.revenue, 'USD')}
            icon={TrendingUp}
            hint="est. 2.5% of demo volume"
          />
          <MetricCard label="Failed payment rate" value={formatPercent(metrics.failedRate)} icon={XCircle} />
          <MetricCard label="Webhook failures" value={formatNumber(metrics.webhookFailures)} icon={WebhookIcon} />
          <MetricCard label="Open risk alerts" value={formatNumber(metrics.openRisks)} icon={ShieldAlert} />
          <MetricCard label="Pending settlements" value={formatNumber(metrics.pendingSettlements)} icon={Banknote} />
        </div>
        {metrics.mixedCurrency && (
          <div className="mt-3 flex items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-500">
            <Info size={14} className="mt-0.5 shrink-0 text-slate-400" />
            Mixed currencies shown as demo aggregate; no FX conversion.
          </div>
        )}
      </Section>

      {/* Merchants */}
      <Section id="merchants">
        <Card>
          <CardHeader title="All merchants" subtitle={`${merchants.length} on the platform`} />
          <DataTable
            columns={merchantColumns}
            data={merchants}
            rowKey={(m) => m.id}
            empty={{ title: 'No merchants', description: 'No merchants have onboarded yet.' }}
          />
        </Card>
      </Section>

      {/* Transactions */}
      <Section id="transactions">
        <Card>
          <CardHeader
            title="All transactions"
            subtitle="Platform-wide payment activity"
          />
          <div className="border-b border-slate-200 p-4">
            <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
              <div className="xl:max-w-xs xl:flex-1">
                <Input
                  placeholder="Search txn / order / email…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  leftIcon={<Search size={16} />}
                />
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:ml-auto xl:flex">
                <Select options={merchantOptions} value={merchantId} onChange={(e) => setMerchantId(e.target.value)} className="xl:w-44" />
                <Select options={STATUS_OPTIONS} value={status} onChange={(e) => setStatus(e.target.value)} className="xl:w-36" />
                <Select options={CURRENCY_OPTIONS} value={currency} onChange={(e) => setCurrency(e.target.value)} className="xl:w-36" />
                <Select options={METHOD_OPTIONS} value={method} onChange={(e) => setMethod(e.target.value)} className="xl:w-40" />
              </div>
              {hasFilters && (
                <Button variant="ghost" size="sm" onClick={clearFilters} leftIcon={<X size={15} />}>
                  Clear
                </Button>
              )}
            </div>
            <p className="mt-3 text-sm text-slate-500">
              {filteredTxns.length} result{filteredTxns.length === 1 ? '' : 's'}
              {filteredTxns.length > TXN_LIMIT ? ` · showing first ${TXN_LIMIT}` : ''}
            </p>
          </div>
          <DataTable
            columns={txnColumns}
            data={filteredTxns.slice(0, TXN_LIMIT)}
            rowKey={(t) => t.id}
            empty={{ title: 'No matching transactions', description: 'Adjust the filters or search.' }}
          />
        </Card>
      </Section>

      {/* Risk alerts */}
      <Section id="risk">
        <Card>
          <CardHeader title="Risk alerts" subtitle={`${metrics.openRisks} open`} />
          <DataTable
            columns={riskColumns}
            data={sortedRisks}
            rowKey={(r) => r.id}
            empty={{ title: 'No risk alerts', description: 'No alerts have been raised.' }}
          />
        </Card>
      </Section>

      {/* Webhook failures */}
      <Section id="webhooks">
        <Card>
          <CardHeader title="Webhook failures" subtitle={`${webhookFailures.length} failed or retrying deliveries`} />
          <DataTable
            columns={failureColumns}
            data={webhookFailures}
            rowKey={(w) => w.id}
            empty={{ title: 'No webhook failures', description: 'All deliveries succeeded.' }}
          />
        </Card>
      </Section>

      {/* Settlements */}
      <Section id="settlements">
        <Card>
          <CardHeader title="Settlement overview" subtitle="Payouts across all merchants" />
          <DataTable
            columns={settlementColumns}
            data={settlements}
            rowKey={(s) => s.id}
            empty={{ title: 'No settlements', description: 'No payouts have been scheduled.' }}
          />
        </Card>
      </Section>

      {/* Activity */}
      <Section id="activity">
        <Card>
          <CardHeader title="System activity log" subtitle="Recent platform events" />
          <DataTable
            columns={activityColumns}
            data={sortedActivity}
            rowKey={(a) => a.id}
            empty={{ title: 'No activity', description: 'No events have been recorded.' }}
          />
        </Card>
      </Section>
    </div>
  );
}
