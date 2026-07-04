import { Wallet, Hourglass, Landmark, CalendarClock } from 'lucide-react';
import { useDemo } from '../../store/DemoContext';
import { MetricCard } from '../../components/MetricCard';
import { Card, CardHeader } from '../../components/ui/Card';
import { DataTable, type Column } from '../../components/DataTable';
import { StatusBadge } from '../../components/StatusBadge';
import { formatCurrency, formatDate } from '../../utils/format';
import type { Settlement } from '../../types';

export function Balance() {
  const { balance, settlements, currentMerchant } = useDemo();

  const sorted = [...settlements]
    .filter((s) => s.merchantId === currentMerchant.id)
    .sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );

  const columns: Column<Settlement>[] = [
    {
      key: 'id',
      header: 'Settlement',
      render: (s) => <span className="id-chip">{s.id}</span>,
    },
    {
      key: 'amount',
      header: 'Amount',
      align: 'right',
      render: (s) => (
        <span className="font-medium text-slate-900">
          {formatCurrency(s.amount, s.currency)}
        </span>
      ),
    },
    {
      key: 'currency',
      header: 'Currency',
      render: (s) => <span className="text-slate-600">{s.currency}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (s) => <StatusBadge status={s.status} />,
    },
    {
      key: 'bank',
      header: 'Bank account',
      render: (s) => <span className="font-mono text-xs text-slate-600">{s.bankAccount}</span>,
    },
    {
      key: 'created',
      header: 'Created',
      align: 'right',
      render: (s) => <span className="text-slate-500">{formatDate(s.createdAt)}</span>,
    },
    {
      key: 'arrival',
      header: 'Expected arrival',
      align: 'right',
      render: (s) => <span className="text-slate-500">{formatDate(s.expectedArrival)}</span>,
    },
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Available balance"
          value={formatCurrency(balance.available, balance.currency)}
          icon={Wallet}
          hint="ready to pay out"
        />
        <MetricCard
          label="Pending balance"
          value={formatCurrency(balance.pending, balance.currency)}
          icon={Hourglass}
          hint="clearing from payments"
        />
        <MetricCard
          label="Settled to date"
          value={formatCurrency(balance.settled, balance.currency)}
          icon={Landmark}
          hint="paid out"
        />
        <MetricCard
          label="Next settlement"
          value={formatDate(balance.nextSettlementDate)}
          icon={CalendarClock}
          hint="automatic payout"
        />
      </div>

      <Card>
        <CardHeader
          title="Settlements"
          subtitle="Payouts to your connected bank account"
        />
        <DataTable
          columns={columns}
          data={sorted}
          rowKey={(s) => s.id}
          empty={{ title: 'No settlements yet' }}
        />
      </Card>
    </div>
  );
}
