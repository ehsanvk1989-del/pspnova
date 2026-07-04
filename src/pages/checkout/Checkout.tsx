import { useMemo, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  CheckCircle2,
  XCircle,
  Clock,
  Ban,
  Lock,
  FileWarning,
  ArrowLeft,
  Receipt,
} from 'lucide-react';
import { useDemo, type SimulationOutcome } from '../../store/DemoContext';
import { PaymentMethodSelector } from '../../components/PaymentMethodSelector';
import { Button } from '../../components/ui/Button';
import { Spinner } from '../../components/ui/Spinner';
import { useToast } from '../../components/ui/Toast';
import { formatCurrency, formatMethod } from '../../utils/format';
import type { PaymentMethod, Transaction } from '../../types';

const OUTCOME_TOAST: Record<
  SimulationOutcome,
  { title: string; tone: 'success' | 'error' | 'warning' | 'info' }
> = {
  success: { title: 'Payment successful', tone: 'success' },
  failure: { title: 'Payment failed', tone: 'error' },
  pending: { title: 'Payment pending', tone: 'warning' },
  cancel: { title: 'Payment cancelled', tone: 'info' },
};

const RESULT_META: Record<
  SimulationOutcome,
  { icon: typeof CheckCircle2; title: string; message: string; ring: string; color: string }
> = {
  success: {
    icon: CheckCircle2,
    title: 'Payment successful',
    message: 'Your payment has been received. A receipt has been sent to your email.',
    ring: 'bg-success-50 text-success-600',
    color: 'text-success-700',
  },
  failure: {
    icon: XCircle,
    title: 'Payment failed',
    message: 'We could not process this payment. Please try another method.',
    ring: 'bg-danger-50 text-danger-600',
    color: 'text-danger-700',
  },
  pending: {
    icon: Clock,
    title: 'Payment pending',
    message: 'Your payment is being processed and will settle shortly.',
    ring: 'bg-warning-50 text-warning-600',
    color: 'text-warning-700',
  },
  cancel: {
    icon: Ban,
    title: 'Payment cancelled',
    message: 'You cancelled this payment. No charge was made.',
    ring: 'bg-slate-100 text-slate-500',
    color: 'text-slate-700',
  },
};

function NotFound({ paymentId }: { paymentId?: string }) {
  return (
    <div className="w-full max-w-md">
      <div className="surface-card p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
          <FileWarning size={22} />
        </div>
        <h1 className="mt-4 text-lg font-semibold text-slate-900">
          Checkout not found
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          No payment link matches{' '}
          <span className="id-chip">{paymentId ?? 'this id'}</span>. It may have
          been removed.
        </p>
        <div className="mt-6">
          <Link to="/payment-links">
            <Button variant="outline" fullWidth leftIcon={<ArrowLeft size={15} />}>
              Back to payment links
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export function Checkout() {
  const { paymentId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { paymentLinks, merchants, currentMerchant, simulatePaymentOutcome } =
    useDemo();

  const link = useMemo(
    () => paymentLinks.find((l) => l.id === paymentId),
    [paymentLinks, paymentId],
  );

  const [method, setMethod] = useState<PaymentMethod>('card');
  const [processing, setProcessing] = useState<SimulationOutcome | null>(null);
  const [result, setResult] = useState<{
    outcome: SimulationOutcome;
    txn: Transaction;
  } | null>(null);

  if (!link) return <NotFound paymentId={paymentId} />;

  const merchant =
    merchants.find((m) => m.id === link.merchantId) ?? currentMerchant;

  const runOutcome = (outcome: SimulationOutcome) => {
    if (processing) return;
    setProcessing(outcome);
    // Brief simulated processing delay so the checkout feels real.
    window.setTimeout(() => {
      const txn = simulatePaymentOutcome({ link, method, outcome });
      setResult({ outcome, txn });
      setProcessing(null);
      const t = OUTCOME_TOAST[outcome];
      toast({ title: t.title, description: `${txn.id} · ${merchant.name}`, tone: t.tone });
    }, 900);
  };

  // Processing screen
  if (processing) {
    return (
      <div className="w-full max-w-md">
        <div className="surface-card flex flex-col items-center px-8 py-14 text-center">
          <Spinner size={32} className="text-primary-600" />
          <h1 className="mt-4 text-lg font-semibold text-slate-900">
            Processing payment…
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Contacting the payment network (simulated).
          </p>
          <div className="mt-6 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-left text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Amount</span>
              <span className="font-medium text-slate-900">
                {formatCurrency(link.amount, link.currency)}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Result screen
  if (result) {
    const meta = RESULT_META[result.outcome];
    const Icon = meta.icon;
    return (
      <div className="w-full max-w-md">
        <div className="surface-card overflow-hidden">
          <div className="flex flex-col items-center px-8 py-10 text-center">
            <div
              className={`flex h-14 w-14 items-center justify-center rounded-full ${meta.ring}`}
            >
              <Icon size={28} />
            </div>
            <h1 className={`mt-4 text-xl font-semibold ${meta.color}`}>
              {meta.title}
            </h1>
            <p className="mt-1.5 max-w-xs text-sm text-slate-500">{meta.message}</p>

            <div className="mt-6 w-full rounded-lg border border-slate-200 bg-slate-50 p-4 text-left">
              <div className="flex items-center justify-between py-1.5">
                <span className="text-sm text-slate-500">Amount</span>
                <span className="text-sm font-semibold text-slate-900">
                  {formatCurrency(link.amount, link.currency)}
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5">
                <span className="text-sm text-slate-500">Transaction</span>
                <span className="id-chip">{result.txn.id}</span>
              </div>
              <div className="flex items-center justify-between py-1.5">
                <span className="text-sm text-slate-500">Method</span>
                <span className="text-sm text-slate-700">{formatMethod(method)}</span>
              </div>
              <div className="flex items-center justify-between py-1.5">
                <span className="text-sm text-slate-500">Merchant</span>
                <span className="text-sm text-slate-700">{merchant.name}</span>
              </div>
            </div>
          </div>
          <div className="space-y-2 border-t border-slate-200 p-5">
            <Button
              fullWidth
              leftIcon={<Receipt size={16} />}
              onClick={() => navigate(`/transactions/${result.txn.id}`)}
            >
              View transaction
            </Button>
            <Button
              fullWidth
              variant="outline"
              onClick={() => navigate('/dashboard')}
            >
              Return to merchant
            </Button>
            <button
              onClick={() => setResult(null)}
              className="mt-1 w-full text-center text-xs text-slate-400 hover:text-slate-600"
            >
              Run another simulation
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Checkout form
  return (
    <div className="w-full max-w-md">
      <div className="surface-card overflow-hidden">
        {/* Merchant + amount header */}
        <div className="border-b border-slate-200 bg-slate-50 px-6 py-5">
          <p className="text-sm font-medium text-slate-500">{merchant.name}</p>
          <p className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">
            {formatCurrency(link.amount, link.currency)}
          </p>
          {link.description && (
            <p className="mt-1 text-sm text-slate-500">{link.description}</p>
          )}
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
            <span>Order {link.orderId}</span>
            {link.customerEmail && <span>{link.customerEmail}</span>}
          </div>
        </div>

        <div className="space-y-5 p-6">
          {/* Method selector */}
          <div>
            <p className="mb-2 text-sm font-medium text-slate-700">Payment method</p>
            <PaymentMethodSelector value={method} onChange={setMethod} />
          </div>

          {/* Method-specific body */}
          {method === 'card' ? (
            <div className="space-y-3">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Card number
                </label>
                <input
                  disabled
                  value="**** **** **** 4242"
                  className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 font-mono text-sm text-slate-400"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Expiry
                  </label>
                  <input
                    disabled
                    value="12/30"
                    className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 font-mono text-sm text-slate-400"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    CVV
                  </label>
                  <input
                    disabled
                    value="***"
                    className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 font-mono text-sm text-slate-400"
                  />
                </div>
              </div>
              <p className="text-xs text-slate-400">
                Fields are disabled placeholders — no card data is collected.
              </p>
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-center">
              <p className="text-sm text-slate-600">
                You’ll complete this payment with{' '}
                <span className="font-medium text-slate-900">
                  {formatMethod(method)}
                </span>
                .
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Simulated — no external redirect occurs.
              </p>
            </div>
          )}

          {/* Simulation buttons */}
          <div className="border-t border-slate-200 pt-4">
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-400">
              Demo controls — choose an outcome
            </p>
            <div className="grid grid-cols-2 gap-2">
              <Button
                onClick={() => runOutcome('success')}
                leftIcon={<CheckCircle2 size={16} />}
              >
                Simulate Success
              </Button>
              <Button
                variant="danger"
                onClick={() => runOutcome('failure')}
                leftIcon={<XCircle size={16} />}
              >
                Simulate Failure
              </Button>
              <Button
                variant="outline"
                onClick={() => runOutcome('pending')}
                leftIcon={<Clock size={16} />}
              >
                Simulate Pending
              </Button>
              <Button
                variant="ghost"
                onClick={() => runOutcome('cancel')}
                leftIcon={<Ban size={16} />}
              >
                Cancel Payment
              </Button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-1.5 border-t border-slate-200 py-3 text-xs text-slate-400">
          <Lock size={12} /> Simulated secure checkout — no real payment
        </div>
      </div>
    </div>
  );
}
