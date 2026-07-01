import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link2, Plus, ExternalLink, CheckCircle2 } from 'lucide-react';
import { useDemo } from '../../store/DemoContext';
import { useToast } from '../../components/ui/Toast';
import type { NewPaymentLinkInput } from '../../store/DemoContext';
import { Card, CardHeader } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Button } from '../../components/ui/Button';
import { CopyButton } from '../../components/CopyButton';
import { DataTable, type Column } from '../../components/DataTable';
import { StatusBadge } from '../../components/StatusBadge';
import { formatCurrency, formatDateTime } from '../../utils/format';
import type { Currency, PaymentLink } from '../../types';

const CURRENCY_OPTIONS = [
  { label: 'USD', value: 'USD' },
  { label: 'EUR', value: 'EUR' },
  { label: 'GBP', value: 'GBP' },
  { label: 'AED', value: 'AED' },
];

const EMPTY_FORM: NewPaymentLinkInput = {
  amount: 0,
  currency: 'USD',
  orderId: '',
  customerEmail: '',
  description: '',
  successUrl: '',
  cancelUrl: '',
};

export function PaymentLinks() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { paymentLinks, currentMerchant, createPaymentLink } = useDemo();

  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState<Currency>('USD');
  const [orderId, setOrderId] = useState('');
  const [email, setEmail] = useState('');
  const [description, setDescription] = useState('');
  const [successUrl, setSuccessUrl] = useState('');
  const [cancelUrl, setCancelUrl] = useState('');
  const [error, setError] = useState('');
  const [justCreated, setJustCreated] = useState<PaymentLink | null>(null);

  const merchantLinks = useMemo(
    () =>
      paymentLinks
        .filter((l) => l.merchantId === currentMerchant.id)
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        ),
    [paymentLinks, currentMerchant.id],
  );

  const fullUrl = (link: PaymentLink) =>
    `${window.location.origin}${link.checkoutUrl}`;

  const resetForm = () => {
    setAmount('');
    setCurrency('USD');
    setOrderId('');
    setEmail('');
    setDescription('');
    setSuccessUrl('');
    setCancelUrl('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const numeric = Number(amount);
    if (!numeric || numeric <= 0) {
      setError('Enter an amount greater than zero.');
      return;
    }
    const link = createPaymentLink({
      ...EMPTY_FORM,
      amount: numeric,
      currency,
      orderId,
      customerEmail: email,
      description,
      successUrl,
      cancelUrl,
    });
    setJustCreated(link);
    resetForm();
    toast({
      title: 'Payment link created',
      description: `${link.id} is ready to share.`,
      tone: 'success',
    });
  };

  const columns: Column<PaymentLink>[] = [
    {
      key: 'link',
      header: 'Link',
      render: (l) => (
        <div className="flex flex-col gap-0.5">
          <span className="id-chip w-fit">{l.id}</span>
          <span className="text-xs text-slate-400">{l.description || '—'}</span>
        </div>
      ),
    },
    {
      key: 'order',
      header: 'Order',
      render: (l) => <span className="text-slate-600">{l.orderId}</span>,
    },
    {
      key: 'amount',
      header: 'Amount',
      align: 'right',
      render: (l) => (
        <span className="font-medium text-slate-900">
          {formatCurrency(l.amount, l.currency)}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (l) => <StatusBadge status={l.status} />,
    },
    {
      key: 'created',
      header: 'Created',
      align: 'right',
      render: (l) => (
        <span className="text-slate-500">{formatDateTime(l.createdAt)}</span>
      ),
    },
    {
      key: 'actions',
      header: '',
      align: 'right',
      render: (l) => (
        <div className="flex justify-end gap-2">
          <CopyButton value={fullUrl(l)} label="Copy" />
          <Button
            variant="outline"
            size="sm"
            leftIcon={<ExternalLink size={14} />}
            onClick={() => navigate(l.checkoutUrl)}
          >
            Open
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
      {/* Form */}
      <div className="lg:col-span-2">
        <Card>
          <CardHeader
            title="Create payment link"
            subtitle="Generate a hosted checkout URL to share"
          />
          <form onSubmit={handleSubmit} className="space-y-4 p-5">
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <Input
                  label="Amount"
                  name="amount"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="149.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>
              <Select
                label="Currency"
                options={CURRENCY_OPTIONS}
                value={currency}
                onChange={(e) => setCurrency(e.target.value as Currency)}
              />
            </div>
            <Input
              label="Order ID"
              name="orderId"
              placeholder="Auto-generated if blank"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
            />
            <Input
              label="Customer email"
              name="email"
              type="email"
              placeholder="customer@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              label="Description"
              name="description"
              placeholder="Pro plan upgrade"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <Input
              label="Success URL"
              name="successUrl"
              placeholder="https://yoursite.com/thanks"
              value={successUrl}
              onChange={(e) => setSuccessUrl(e.target.value)}
            />
            <Input
              label="Cancel URL"
              name="cancelUrl"
              placeholder="https://yoursite.com/cancelled"
              value={cancelUrl}
              onChange={(e) => setCancelUrl(e.target.value)}
            />
            {error && <p className="text-sm text-danger-600">{error}</p>}
            <Button type="submit" fullWidth leftIcon={<Plus size={16} />}>
              Create payment link
            </Button>
          </form>
        </Card>

        {justCreated && (
          <Card className="mt-4 border-primary-200 bg-primary-50/40">
            <div className="p-5">
              <div className="flex items-center gap-2 text-success-700">
                <CheckCircle2 size={18} />
                <p className="text-sm font-semibold">Link ready to share</p>
              </div>
              <div className="mt-3 flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2">
                <Link2 size={15} className="shrink-0 text-slate-400" />
                <span className="truncate font-mono text-xs text-slate-700">
                  {fullUrl(justCreated)}
                </span>
              </div>
              <div className="mt-3 flex gap-2">
                <CopyButton
                  value={fullUrl(justCreated)}
                  label="Copy link"
                  className="px-3 py-2 text-sm"
                />
                <Button
                  size="sm"
                  leftIcon={<ExternalLink size={15} />}
                  onClick={() => navigate(justCreated.checkoutUrl)}
                >
                  Open checkout
                </Button>
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* List */}
      <div className="lg:col-span-3">
        <Card>
          <CardHeader
            title="Payment links"
            subtitle={`${merchantLinks.length} created`}
          />
          <DataTable
            columns={columns}
            data={merchantLinks}
            rowKey={(l) => l.id}
            empty={{
              title: 'No payment links yet',
              description: 'Create your first link with the form on the left.',
            }}
          />
        </Card>
      </div>
    </div>
  );
}
