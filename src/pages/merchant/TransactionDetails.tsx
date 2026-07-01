import { useMemo, useState, type ReactNode } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Undo2,
  Mail,
  User,
  CreditCard,
  ShieldAlert,
  Webhook as WebhookIcon,
  FileWarning,
} from 'lucide-react';
import { useDemo } from '../../store/DemoContext';
import { useToast } from '../../components/ui/Toast';
import { Card, CardHeader } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { StatusBadge } from '../../components/StatusBadge';
import { Timeline } from '../../components/Timeline';
import { EmptyState } from '../../components/EmptyState';
import { buildTimeline } from '../../utils/metrics';
import {
  formatCurrency,
  formatDateTime,
  formatMethod,
} from '../../utils/format';

function riskTone(score: number) {
  if (score >= 60) return { label: 'High', color: 'text-danger-600', bar: 'bg-danger-500' };
  if (score >= 30) return { label: 'Medium', color: 'text-warning-600', bar: 'bg-warning-500' };
  return { label: 'Low', color: 'text-success-600', bar: 'bg-success-500' };
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5">
      <span className="text-sm text-slate-500">{label}</span>
      <span className="text-right text-sm font-medium text-slate-900">{children}</span>
    </div>
  );
}

export function TransactionDetails() {
  const { transactionId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { transactions, webhooks, setTransactions } = useDemo();

  const [confirmOpen, setConfirmOpen] = useState(false);

  const txn = useMemo(
    () => transactions.find((t) => t.id === transactionId),
    [transactions, transactionId],
  );

  const relatedWebhooks = useMemo(
    () =>
      webhooks
        .filter((w) => w.transactionId === transactionId)
        .sort(
          (a, b) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
        ),
    [webhooks, transactionId],
  );

  if (!txn) {
    return (
      <Card>
        <EmptyState
          icon={FileWarning}
          title="Transaction not found"
          description={`No transaction matches ${transactionId ?? 'that id'}.`}
          action={
            <Link to="/transactions">
              <Button variant="outline" size="sm" leftIcon={<ArrowLeft size={15} />}>
                Back to transactions
              </Button>
            </Link>
          }
        />
      </Card>
    );
  }

  const timeline = buildTimeline(txn);
  const risk = riskTone(txn.riskScore);
  const canRefund = txn.status === 'succeeded';

  const doRefund = () => {
    setTransactions((prev) =>
      prev.map((t) =>
        t.id === txn.id
          ? { ...t, status: 'refunded', updatedAt: new Date().toISOString() }
          : t,
      ),
    );
    setConfirmOpen(false);
    toast({
      title: 'Refund simulated',
      description: `${txn.id} was marked as refunded.`,
      tone: 'success',
    });
  };

  return (
    <div className="space-y-5">
      {/* Header row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/transactions')}
            className="rounded-lg border border-slate-200 bg-white p-2 text-slate-500 hover:bg-slate-50"
            aria-label="Back"
          >
            <ArrowLeft size={16} />
          </button>
          <div>
            <div className="flex items-center gap-2.5">
              <span className="id-chip text-sm">{txn.id}</span>
              <StatusBadge status={txn.status} />
            </div>
            <p className="mt-0.5 text-sm text-slate-500">
              Order {txn.orderId} · {formatDateTime(txn.createdAt)}
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          leftIcon={<Undo2 size={16} />}
          disabled={!canRefund}
          onClick={() => setConfirmOpen(true)}
          title={canRefund ? 'Simulate a refund' : 'Only succeeded payments can be refunded'}
        >
          Simulate refund
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Left column */}
        <div className="space-y-5 lg:col-span-2">
          {/* Summary */}
          <Card>
            <CardHeader title="Payment summary" />
            <div className="p-5">
              <p className="text-3xl font-semibold tracking-tight text-slate-900">
                {formatCurrency(txn.amount, txn.currency)}
              </p>
              <p className="mt-1 text-sm text-slate-500">{txn.description}</p>
              <div className="mt-4 divide-y divide-slate-100 border-t border-slate-100">
                <Field label="Amount">{formatCurrency(txn.amount, txn.currency)}</Field>
                <Field label="Currency">{txn.currency}</Field>
                <Field label="Status"><StatusBadge status={txn.status} /></Field>
                <Field label="Order ID"><span className="id-chip">{txn.orderId}</span></Field>
                <Field label="Created">{formatDateTime(txn.createdAt)}</Field>
                <Field label="Last updated">{formatDateTime(txn.updatedAt)}</Field>
              </div>
            </div>
          </Card>

          {/* Timeline */}
          <Card>
            <CardHeader title="Payment timeline" />
            <div className="p-5">
              <Timeline entries={timeline} />
            </div>
          </Card>

          {/* Webhook delivery */}
          <Card>
            <CardHeader
              title="Webhook delivery"
              subtitle={`${relatedWebhooks.length} event${relatedWebhooks.length === 1 ? '' : 's'} for this payment`}
            />
            <div className="p-5">
              {relatedWebhooks.length === 0 ? (
                <EmptyState
                  icon={WebhookIcon}
                  title="No webhook events"
                  description="No delivery attempts have been logged for this payment."
                />
              ) : (
                <ul className="space-y-3">
                  {relatedWebhooks.map((w) => (
                    <li
                      key={w.id}
                      className="flex items-center justify-between gap-3 rounded-lg border border-slate-100 p-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                          <WebhookIcon size={15} />
                        </span>
                        <div>
                          <p className="font-mono text-sm text-slate-800">{w.eventType}</p>
                          <p className="text-xs text-slate-400">
                            {w.id} · HTTP {w.httpStatus} · {formatDateTime(w.createdAt)}
                          </p>
                        </div>
                      </div>
                      <StatusBadge status={w.deliveryStatus} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Card>

          {/* Metadata */}
          <Card>
            <CardHeader title="Metadata" />
            <div className="p-5">
              {txn.metadata && Object.keys(txn.metadata).length > 0 ? (
                <div className="divide-y divide-slate-100">
                  {Object.entries(txn.metadata).map(([k, v]) => (
                    <Field key={k} label={k}>
                      <span className="font-mono text-xs">{v}</span>
                    </Field>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500">No metadata attached.</p>
              )}
            </div>
          </Card>
        </div>

        {/* Right column */}
        <div className="space-y-5">
          {/* Customer */}
          <Card>
            <CardHeader title="Customer" />
            <div className="space-y-3 p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-100 text-primary-700">
                  <User size={16} />
                </span>
                <div>
                  <p className="text-sm font-medium text-slate-900">{txn.customerName}</p>
                  <p className="flex items-center gap-1 text-xs text-slate-500">
                    <Mail size={12} /> {txn.customerEmail}
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Payment method */}
          <Card>
            <CardHeader title="Payment method" />
            <div className="p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                  <CreditCard size={16} />
                </span>
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    {formatMethod(txn.method)}
                  </p>
                  <p className="text-xs text-slate-500">
                    {txn.method === 'card' ? '•••• 4242' : 'Simulated method'}
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Risk */}
          <Card>
            <CardHeader title="Risk assessment" />
            <div className="p-5">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm text-slate-500">
                  <ShieldAlert size={15} /> Risk score
                </span>
                <span className={`text-sm font-semibold ${risk.color}`}>
                  {txn.riskScore} · {risk.label}
                </span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full ${risk.bar}`}
                  style={{ width: `${txn.riskScore}%` }}
                />
              </div>
              <p className="mt-3 text-xs text-slate-400">
                Simulated score based on demo signals.
              </p>
            </div>
          </Card>
        </div>
      </div>

      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Simulate refund"
        description={`This will mark ${txn.id} as refunded in the demo. No real refund is issued.`}
        footer={
          <>
            <Button variant="outline" onClick={() => setConfirmOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={doRefund} leftIcon={<Undo2 size={16} />}>
              Refund {formatCurrency(txn.amount, txn.currency)}
            </Button>
          </>
        }
      />
    </div>
  );
}
