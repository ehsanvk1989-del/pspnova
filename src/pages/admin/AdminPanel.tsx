import { PagePlaceholder } from '../../components/PagePlaceholder';
import { Card } from '../../components/ui/Card';
import { useDemo } from '../../store/DemoContext';

// Phase 1 placeholder. The full operator console (platform metrics and the
// merchants / transactions / risk / webhook-failures / settlements / activity
// sections) is built in Phase 4. Here we only prove context wiring.
export function AdminPanel() {
  const { merchants, transactions, riskAlerts, settlements } = useDemo();

  const stats = [
    { label: 'Merchants', value: merchants.length },
    { label: 'Transactions', value: transactions.length },
    { label: 'Risk alerts', value: riskAlerts.length },
    { label: 'Settlements', value: settlements.length },
  ];

  return (
    <PagePlaceholder
      title="PSP Admin Panel"
      description="Platform metrics and the merchants, transactions, risk, webhook-failure, settlement and activity sections are built in Phase 4."
      phase="Phase 4"
    >
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="p-5">
            <p className="text-sm text-slate-500">{s.label}</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900">{s.value}</p>
            <p className="mt-1 text-xs text-slate-400">from DemoContext</p>
          </Card>
        ))}
      </div>
    </PagePlaceholder>
  );
}
