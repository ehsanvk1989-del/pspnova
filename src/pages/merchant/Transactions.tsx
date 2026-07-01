import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useDemo } from '../../store/DemoContext';
import { DataTable, type Column } from '../../components/DataTable';
import { StatusBadge } from '../../components/StatusBadge';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Button } from '../../components/ui/Button';
import { formatCurrency, formatDateTime, formatMethod } from '../../utils/format';
import type { Transaction } from '../../types';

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

export function Transactions() {
  const navigate = useNavigate();
  const { transactions, currentMerchant } = useDemo();

  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('');
  const [currency, setCurrency] = useState('');
  const [method, setMethod] = useState('');

  const merchantTxns = useMemo(
    () =>
      transactions
        .filter((t) => t.merchantId === currentMerchant.id)
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        ),
    [transactions, currentMerchant.id],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return merchantTxns.filter((t) => {
      if (status && t.status !== status) return false;
      if (currency && t.currency !== currency) return false;
      if (method && t.method !== method) return false;
      if (q) {
        const haystack =
          `${t.id} ${t.orderId} ${t.customerEmail} ${t.customerName}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [merchantTxns, query, status, currency, method]);

  const hasFilters = query || status || currency || method;
  const clearAll = () => {
    setQuery('');
    setStatus('');
    setCurrency('');
    setMethod('');
  };

  const columns: Column<Transaction>[] = [
    {
      key: 'id',
      header: 'Transaction',
      render: (t) => (
        <div className="flex flex-col gap-0.5">
          <span className="id-chip w-fit">{t.id}</span>
          <span className="text-xs text-slate-400">{t.orderId}</span>
        </div>
      ),
    },
    {
      key: 'customer',
      header: 'Customer',
      render: (t) => (
        <div className="flex flex-col">
          <span className="text-slate-700">{t.customerName}</span>
          <span className="text-xs text-slate-400">{t.customerEmail}</span>
        </div>
      ),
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
    <div className="space-y-4">
      <Card className="p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="lg:max-w-xs lg:flex-1">
            <Input
              placeholder="Search by txn, order or email…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              leftIcon={<Search size={16} />}
            />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:ml-auto lg:flex">
            <Select
              options={STATUS_OPTIONS}
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="lg:w-40"
            />
            <Select
              options={CURRENCY_OPTIONS}
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="lg:w-40"
            />
            <Select
              options={METHOD_OPTIONS}
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              className="lg:w-44"
            />
          </div>
          {hasFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAll}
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
            {filtered.length} transaction{filtered.length === 1 ? '' : 's'}
          </p>
        </div>
        <DataTable
          columns={columns}
          data={filtered}
          rowKey={(t) => t.id}
          onRowClick={(t) => navigate(`/transactions/${t.id}`)}
          empty={{
            title: 'No matching transactions',
            description: 'Try adjusting your search or filters.',
          }}
        />
      </Card>
    </div>
  );
}
