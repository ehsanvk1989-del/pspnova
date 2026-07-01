import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';
import { useDemo } from '../store/DemoContext';

const TITLES: Record<string, { title: string; subtitle: string }> = {
  '/dashboard': { title: 'Dashboard', subtitle: 'Overview of your payments activity' },
  '/transactions': { title: 'Transactions', subtitle: 'All payments processed on your account' },
  '/payment-links': { title: 'Payment Links', subtitle: 'Create and share hosted checkout links' },
  '/api-keys': { title: 'API Keys', subtitle: 'Manage your integration credentials' },
  '/webhooks': { title: 'Webhooks', subtitle: 'Delivery log for payment events' },
  '/balance': { title: 'Balance & Settlements', subtitle: 'Funds and payout schedule' },
  '/settings': { title: 'Settings', subtitle: 'Business profile and preferences' },
};

export function MerchantLayout() {
  const location = useLocation();
  const { currentMerchant } = useDemo();

  const match =
    Object.entries(TITLES).find(([path]) =>
      location.pathname.startsWith(path),
    )?.[1] ?? { title: 'Dashboard', subtitle: '' };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar variant="merchant" />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          title={match.title}
          subtitle={match.subtitle}
          merchantName={currentMerchant.name}
          variant="merchant"
        />
        <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
