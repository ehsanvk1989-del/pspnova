import { useMemo, type ReactNode } from 'react';
import {
  Building2,
  DollarSign,
  TrendingUp,
  XCircle,
  UserCheck,
  UserX,
  Webhook as WebhookIcon,
  ShieldAlert,
  CheckCircle2,
} from 'lucide-react';
import { useDemo } from '../../store/DemoContext';
import { MetricCard } from '../../components/MetricCard';
import { Card, CardHeader } from '../../components/ui/Card';
import { DataTable, type Column } from '../../components/DataTable';
import { StatusBadge } from '../../components/StatusBadge';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/EmptyState';
import {
  formatCompactCurrency,
  formatCurrency,
  formatDate,
  formatDateTime,
  formatMethod,
  formatNumber,
  formatPercent,
  formatRelative,
} from '../../utils/format';
import type { Merchant, Settlement, Transaction, Webhook } from '../../types';

function Section({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      {children}
    </section>
  );
}

export function AdminPanel() {
  const {
    merchants,
    transactions,
    webhooks,
    riskAlerts,
    settlements,
    activityLogs,
  } = useDemo();

  const metrics = useMemo(() => {
    const succeeded = transactions.filter((t) => t.status === 'succeeded');
    const volume = succeeded.reduce((sum, t) => sum + t.amount, 0);
    const failed = transactions.filter((t) => t.status === 'failed').length;
    const failedRate =
      transactions.length === 0 ? 0 : (failed / transactions.length) * 100;
    return {
      volume,
      revenue: volume * 0.025,
      failedRate,
      active: merchants.filter((m) => m.status === 'active').length,
      suspended: merchants.filter((m) => m.status === 'suspended').length,
      webhookFailures: webhooks.filter((w) => w.deliveryStatus === 'failed').length,
      openRisks: riskAlerts.filter((r) => !r.resolved).length,
    };
  }, [transactions, merchants, webhooks, riskAlerts]);

  const recentTxns = useMemo(
    () =>
      [...transactions]
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        )
        .slice(0, 12),
    [transactions],
  );

  const webhookFailures = useMemo(
    () => webhooks.filter((w) => w.deliveryStatus === 'failed'),
    [webhooks],
  );

  const merchantColumns: Column<Merchant>[] = [
    {
      key: 'name',
      header: 'Merchant',
      render: (m) => (
        <div className="flex flex-col">
          <span className="font-medium text-slate-800">{m.name}</span>
          <span className="id-chip w-fit">{m.id}</span>
        </div>
      ),
    },
    { key: 'country', header: 'Country', render: (m) => <span className="text-slate-600">{m.country}</span> },
    { key: 'status', header: 'Status', render: (m) => <StatusBadge status={m.status} /> },
    { key: 'risk', header: 'Risk', render: (m) => <StatusBadge status={m.riskLevel} dot={false} /> },
    {
      key: 'volume',
      header: 'Volume',
      align: 'right',
      render: (m) => (
        <span className="font-medium text-slate-900">
          {formatCompactCurrency(m.volume, m.currency)}
        </span>
      ),
    },
  ];

  const txnColumns: Column<Transaction>[] = [
    { key: 'merchant', header: 'Merchant', render: (t) => <span className="text-slate-700">{t.merchantName}</span> },
    { key: 'id', header: 'Transaction', render: (t) => <span className="id-chip">{t.id}</span> },
    { key: 'method', header: 'Method', render: (t) => <span className="text-slate-600">{formatMethod(t.method)}</span> },
    {
      key: 'amount',
      header: 'Amount',
      align: 'right',
      render: (t) => (
        <span className="font-medium text-slate-900">{formatCurrency(t.amount, t.currency)}</span>
      ),
    },
    { key: 'status', header: 'Status', render: (t) => <StatusBadge status={t.status} /> },
    {
      key: 'date',
      header: 'Date',
      align: 'right',
      render: (t) => <span className="text-slate-500">{formatDateTime(t.createdAt)}</span>,
    },
  ];

  const failureColumns: Column<Webhook>[] = [
    {
      key: 'event',
      header: 'Event',
      render: (w) => (
        <div className="flex flex-col gap-0.5">
          <span className="font-mono text-sm text-slate-800">{w.eventType}</span>
          <span className="id-chip w-fit">{w.id}</span>
        </div>
      ),
    },
    { key: 'txn', header: 'Transaction', render: (w) => <span className="id-chip">{w.transactionId}</span> },
    {
      key: 'http',
      header: 'HTTP',
      align: 'center',
      render: (w) => <span className="font-medium text-danger-600">{w.httpStatus}</span>,
    },
    { key: 'retries', header: 'Retries', align: 'center', render: (w) => <span className="text-slate-600">{w.retryCount}</span> },
    {
      key: 'created',
      header: 'Created',
      align: 'right',
      render: (w) => <span className="text-slate-500">{formatDateTime(w.createdAt)}</span>,
    },
  ];

  const settlementColumns: Column<Settlement>[] = [
    { key: 'id', header: 'Settlement', render: (s) => <span className="id-chip">{s.id}</span> },
    {
      key: 'amount',
      header: 'Amount',
      align: 'right',
      render: (s) => (
        <span className="font-medium text-slate-900">{formatCurrency(s.amount, s.currency)}</span>
      ),
    },
    { key: 'status', header: 'Status', render: (s) => <StatusBadge status={s.status} /> },
    { key: 'bank', header: 'Bank', render: (s) => <span className="font-mono text-xs text-slate-600">{s.bankAccount}</span> },
    {
      key: 'arrival',
      header: 'Expected arrival',
      align: 'right',
      render: (s) => <span className="text-slate-500">{formatDate(s.expectedArrival)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Platform metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard label="Total merchants" value={formatNumber(merchants.length)} icon={Building2} />
        <MetricCard
          label="Demo volume"
          value={formatCompactCurrency(metrics.volume, 'USD')}
          icon={DollarSign}
          hint="mixed currencies; no FX conversion"
        />
        <MetricCard
          label="Platform revenue"
          value={formatCompactCurrency(metrics.revenue, 'USD')}
          icon={TrendingUp}
          hint="est. 2.5% of demo volume"
        />
        <MetricCard
          label="Failed payment rate"
          value={formatPercent(metrics.failedRate)}
          icon={XCircle}
        />
        <MetricCard label="Active merchants" value={formatNumber(metrics.active)} icon={UserCheck} />
        <MetricCard label="Suspended merchants" value={formatNumber(metrics.suspended)} icon={UserX} />
        <MetricCard label="Webhook failures" value={formatNumber(metrics.webhookFailures)} icon={WebhookIcon} />
        <MetricCard label="Open risk alerts" value={formatNumber(metrics.openRisks)} icon={ShieldAlert} />
      </div>

      {/* Merchants */}
      <Section id="merchants">
        <Card>
          <CardHeader title="Merchants" subtitle={`${merchants.length} on the platform`} />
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
            title="Recent transactions"
            subtitle={`Latest 12 of ${formatNumber(transactions.length)} platform-wide`}
          />
          <DataTable
            columns={txnColumns}
            data={recentTxns}
            rowKey={(t) => t.id}
            empty={{ title: 'No transactions', description: 'No payments have been processed yet.' }}
          />
        </Card>
      </Section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Risk alerts */}
        <Section id="risk">
          <Card>
            <CardHeader title="Risk alerts" subtitle={`${metrics.openRisks} open`} />
            <div className="p-5">
              {riskAlerts.length === 0 ? (
                <EmptyState icon={ShieldAlert} title="No risk alerts" />
              ) : (
                <ul className="space-y-3">
                  {riskAlerts.map((r) => (
                    <li key={r.id} className="rounded-lg border border-slate-100 p-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <StatusBadge status={r.level} dot={false} />
                          <span className="text-sm font-medium text-slate-800">
                            {r.merchantName}
                          </span>
                        </div>
                        {r.resolved ? (
                          <Badge tone="success" dot>
                            Resolved
                          </Badge>
                        ) : (
                          <Badge tone="warning" dot>
                            Open
                          </Badge>
                        )}
                      </div>
                      <p className="mt-1.5 text-sm text-slate-600">{r.reason}</p>
                      <p className="mt-1 text-xs text-slate-400">
                        {formatRelative(r.createdAt)}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Card>
        </Section>

        {/* Activity */}
        <Section id="activity">
          <Card>
            <CardHeader title="System activity" subtitle="Recent platform events" />
            <div className="p-5">
              {activityLogs.length === 0 ? (
                <EmptyState icon={CheckCircle2} title="No activity yet" />
              ) : (
                <ul className="space-y-3">
                  {activityLogs.slice(0, 10).map((a) => (
                    <li key={a.id} className="flex items-start gap-3">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-500" />
                      <div className="min-w-0">
                        <p className="text-sm text-slate-800">
                          <span className="font-medium">{a.action}</span>{' '}
                          <span className="text-slate-500">— {a.target}</span>
                        </p>
                        <p className="text-xs text-slate-400">
                          {a.actor} · {formatRelative(a.createdAt)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Card>
        </Section>
      </div>

      {/* Webhook failures */}
      <Section id="webhooks">
        <Card>
          <CardHeader
            title="Webhook failures"
            subtitle={`${webhookFailures.length} failed deliveries`}
          />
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
          <CardHeader title="Settlement overview" subtitle="Platform payouts" />
          <DataTable
            columns={settlementColumns}
            data={settlements}
            rowKey={(s) => s.id}
            empty={{ title: 'No settlements', description: 'No payouts have been scheduled yet.' }}
          />
        </Card>
      </Section>
    </div>
  );
}
