import { PagePlaceholder } from '../../components/PagePlaceholder';
import { Card } from '../../components/ui/Card';
import { useDemo } from '../../store/DemoContext';

// Phase 1 placeholder. The real dashboard (metrics, charts, recent table)
// is built in Phase 2. Here we only prove the context is wired.
export function Dashboard() {
  const { transactions, paymentLinks, webhooks } = useDemo();

  const stats = [
    { label: 'Seed transactions', value: transactions.length },
    { label: 'Payment links', value: paymentLinks.length },
    { label: 'Webhook events', value: webhooks.length },
  ];

  return (
    <PagePlaceholder
      title="Merchant Dashboard"
      description="Metric cards, payment-volume and status charts, and a recent-transactions table will live here."
      phase="Phase 2"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <Card key={s.label} className="p-5">
            <p className="text-sm text-slate-500">{s.label}</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900">{s.value}</p>
            <p className="mt-1 text-xs text-slate-400">loaded from DemoContext</p>
          </Card>
        ))}
      </div>
    </PagePlaceholder>
  );
}
