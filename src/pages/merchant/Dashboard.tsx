import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import {
  DollarSign,
  CheckCircle2,
  XCircle,
  Clock,
  Wallet,
  Hourglass,
  Landmark,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';
import { useDemo } from '../../store/DemoContext';
import {
  computeMetrics,
  buildVolumeSeries,
  buildStatusDistribution,
} from '../../utils/metrics';
import {
  formatCompactCurrency,
  formatCurrency,
  formatDateTime,
  formatMethod,
  formatNumber,
  formatPercent,
} from '../../utils/format';
import { MetricCard } from '../../components/MetricCard';
import { ChartCard } from '../../components/ChartCard';
import { DataTable, type Column } from '../../components/DataTable';
import { StatusBadge } from '../../components/StatusBadge';
import { Card, CardHeader } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import type { Transaction } from '../../types';

export function Dashboard() {
  const navigate = useNavigate();
  const { transactions, balance, currentMerchant } = useDemo();

  const merchantTxns = useMemo(
    () => transactions.filter((t) => t.merchantId === currentMerchant.id),
    [transactions, currentMerchant.id],
  );

  const metrics = useMemo(() => computeMetrics(merchantTxns), [merchantTxns]);
  const volumeSeries = useMemo(() => buildVolumeSeries(merchantTxns), [merchantTxns]);
  const statusSlices = useMemo(
    () => buildStatusDistribution(metrics.counts),
    [metrics.counts],
  );

  const currency = currentMerchant.currency;
  const recent = useMemo(
    () =>
      [...merchantTxns]
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        )
        .slice(0, 6),
    [merchantTxns],
  );

  const columns: Column<Transaction>[] = [
    {
      key: 'id',
      header: 'Transaction',
      render: (t) => <span className="id-chip">{t.id}</span>,
    },
    {
      key: 'customer',
      header: 'Customer',
      render: (t) => <span className="text-slate-700">{t.customerName}</span>,
    },
    {
      key: 'method',
      header: 'Method',
      render: (t) => <span className="text-slate-600">{formatMethod(t.method)}</span>,
    },
    {
      key: 'amount',
      header: 'Amount',
      align: 'right',
      render: (t) => (
        <span className="font-medium text-slate-900">
          {formatCurrency(t.amount, t.currency)}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (t) => <StatusBadge status={t.status} />,
    },
    {
      key: 'date',
      header: 'Date',
      align: 'right',
      render: (t) => (
        <span className="text-slate-500">{formatDateTime(t.createdAt)}</span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Primary metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Processed volume"
          value={formatCompactCurrency(metrics.volume, currency)}
          icon={DollarSign}
          trend={{ value: '8.2%', direction: 'up' }}
          hint="vs last period"
        />
        <MetricCard
          label="Successful payments"
          value={formatNumber(metrics.counts.succeeded)}
          icon={CheckCircle2}
          hint={`${formatNumber(metrics.total)} total`}
        />
        <MetricCard
          label="Failed payments"
          value={formatNumber(metrics.counts.failed)}
          icon={XCircle}
          hint="declined or errored"
        />
        <MetricCard
          label="Pending payments"
          value={formatNumber(metrics.counts.pending)}
          icon={Clock}
          hint="awaiting settlement"
        />
      </div>

      {/* Balance + success rate */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Current balance"
          value={formatCurrency(balance.available, balance.currency)}
          icon={Wallet}
          hint="available now"
        />
        <MetricCard
          label="Pending balance"
          value={formatCurrency(balance.pending, balance.currency)}
          icon={Hourglass}
          hint="clearing"
        />
        <MetricCard
          label="Settlement balance"
          value={formatCurrency(balance.settled, balance.currency)}
          icon={Landmark}
          hint="paid out to date"
        />
        <MetricCard
          label="Success rate"
          value={formatPercent(metrics.successRate)}
          icon={TrendingUp}
          trend={{ value: '1.4%', direction: 'up' }}
          hint="succeeded vs failed"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ChartCard
            title="Payment volume"
            subtitle="Successful volume, last 14 days"
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={volumeSeries} margin={{ left: -12, right: 8, top: 4 }}>
                <defs>
                  <linearGradient id="volFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#eef2f7" vertical={false} />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 11, fill: '#94a3b8' }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: '#94a3b8' }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => formatCompactCurrency(Number(v), currency)}
                  width={64}
                />
                <Tooltip
                  formatter={(v) => [formatCurrency(Number(v), currency), 'Volume']}
                  contentStyle={{
                    borderRadius: 8,
                    border: '1px solid #e2e8f0',
                    fontSize: 12,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="volume"
                  stroke="#4f46e5"
                  strokeWidth={2}
                  fill="url(#volFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        <ChartCard title="Status distribution" subtitle="All transactions">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={statusSlices}
                dataKey="value"
                nameKey="label"
                innerRadius={52}
                outerRadius={78}
                paddingAngle={2}
              >
                {statusSlices.map((slice) => (
                  <Cell key={slice.status} fill={slice.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(v, n) => [formatNumber(Number(v)), n as string]}
                contentStyle={{
                  borderRadius: 8,
                  border: '1px solid #e2e8f0',
                  fontSize: 12,
                }}
              />
              <Legend
                iconType="circle"
                wrapperStyle={{ fontSize: 12 }}
                formatter={(value) => (
                  <span className="text-slate-600">{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Recent transactions */}
      <Card>
        <CardHeader
          title="Recent transactions"
          subtitle="Latest activity on your account"
          action={
            <Button
              variant="ghost"
              size="sm"
              rightIcon={<ArrowRight size={15} />}
              onClick={() => navigate('/transactions')}
            >
              View all
            </Button>
          }
        />
        <DataTable
          columns={columns}
          data={recent}
          rowKey={(t) => t.id}
          onRowClick={(t) => navigate(`/transactions/${t.id}`)}
          empty={{ title: 'No transactions yet' }}
        />
      </Card>
    </div>
  );
}
