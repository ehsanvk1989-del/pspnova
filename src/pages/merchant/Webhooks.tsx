import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useDemo } from '../../store/DemoContext';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Button } from '../../components/ui/Button';
import { MetricCard } from '../../components/MetricCard';
import { DataTable, type Column } from '../../components/DataTable';
import { StatusBadge } from '../../components/StatusBadge';
import { formatDateTime } from '../../utils/format';
import type { Webhook } from '../../types';

const EVENT_OPTIONS = [
  { label: 'All events', value: '' },
  { label: 'payment.created', value: 'payment.created' },
  { label: 'payment.succeeded', value: 'payment.succeeded' },
  { label: 'payment.failed', value: 'payment.failed' },
  { label: 'payment.refunded', value: 'payment.refunded' },
  { label: 'payment.chargeback', value: 'payment.chargeback' },
];

const DELIVERY_OPTIONS = [
  { label: 'All deliveries', value: '' },
  { label: 'Delivered', value: 'delivered' },
  { label: 'Failed', value: 'failed' },
  { label: 'Pending', value: 'pending' },
  { label: 'Retrying', value: 'retrying' },
];

export function Webhooks() {
  const navigate = useNavigate();
  const { webhooks } = useDemo();

  const [query, setQuery] = useState('');
  const [eventType, setEventType] = useState('');
  const [delivery, setDelivery] = useState('');

  const sorted = useMemo(
    () =>
      [...webhooks].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      ),
    [webhooks],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sorted.filter((w) => {
      if (eventType && w.eventType !== eventType) return false;
      if (delivery && w.deliveryStatus !== delivery) return false;
      if (q) {
        const hay = `${w.id} ${w.transactionId} ${w.eventType}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [sorted, query, eventType, delivery]);

  const deliveredCount = webhooks.filter((w) => w.deliveryStatus === 'delivered').length;
  const failedCount = webhooks.filter((w) => w.deliveryStatus === 'failed').length;
  const hasFilters = query || eventType || delivery;

  const columns: Column<Webhook>[] = [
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
    {
      key: 'txn',
      header: 'Transaction',
      render: (w) => (
        <button
          onClick={() => navigate(`/transactions/${w.transactionId}`)}
          className="id-chip hover:bg-slate-200"
        >
          {w.transactionId}
        </button>
      ),
    },
    {
      key: 'target',
      header: 'Target URL',
      render: (w) => (
        <span className="max-w-[220px] truncate text-xs text-slate-500" title={w.targetUrl}>
          {w.targetUrl}
        </span>
      ),
    },
    {
      key: 'http',
      header: 'HTTP',
      align: 'center',
      render: (w) => (
        <span
          className={
            w.httpStatus >= 200 && w.httpStatus < 300
              ? 'font-medium text-success-600'
              : 'font-medium text-danger-600'
          }
        >
          {w.httpStatus}
        </span>
      ),
    },
    {
      key: 'delivery',
      header: 'Delivery',
      render: (w) => <StatusBadge status={w.deliveryStatus} />,
    },
    {
      key: 'retries',
      header: 'Retries',
      align: 'center',
      render: (w) => <span className="text-slate-600">{w.retryCount}</span>,
    },
    {
      key: 'created',
      header: 'Created',
      align: 'right',
      render: (w) => (
        <span className="text-slate-500">{formatDateTime(w.createdAt)}</span>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <MetricCard label="Total events" value={String(webhooks.length)} />
        <MetricCard label="Delivered" value={String(deliveredCount)} icon={CheckCircle2} />
        <MetricCard label="Failed" value={String(failedCount)} icon={AlertTriangle} />
      </div>

      <Card className="p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="lg:max-w-xs lg:flex-1">
            <Input
              placeholder="Search by event or txn id…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              leftIcon={<Search size={16} />}
            />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:ml-auto lg:flex">
            <Select
              options={EVENT_OPTIONS}
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
              className="lg:w-48"
            />
            <Select
              options={DELIVERY_OPTIONS}
              value={delivery}
              onChange={(e) => setDelivery(e.target.value)}
              className="lg:w-44"
            />
          </div>
          {hasFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setQuery('');
                setEventType('');
                setDelivery('');
              }}
              leftIcon={<X size={15} />}
            >
              Clear
            </Button>
          )}
        </div>
      </Card>

      <Card>
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
          <p className="text-sm font-medium text-slate-700">
            {filtered.length} event{filtered.length === 1 ? '' : 's'}
          </p>
        </div>
        <DataTable
          columns={columns}
          data={filtered}
          rowKey={(w) => w.id}
          empty={{
            title: 'No webhook events',
            description: 'Events from checkout simulations will appear here.',
          }}
        />
      </Card>
    </div>
  );
}
