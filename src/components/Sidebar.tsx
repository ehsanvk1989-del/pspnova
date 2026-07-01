import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  ArrowLeftRight,
  Link2,
  KeyRound,
  Webhook,
  Wallet,
  Settings,
  ShieldCheck,
  Building2,
  AlertTriangle,
  Users,
  Activity,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '../utils/cn';

interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
}

const MERCHANT_NAV: NavItem[] = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
  { to: '/payment-links', label: 'Payment Links', icon: Link2 },
  { to: '/api-keys', label: 'API Keys', icon: KeyRound },
  { to: '/webhooks', label: 'Webhooks', icon: Webhook },
  { to: '/balance', label: 'Balance', icon: Wallet },
  { to: '/settings', label: 'Settings', icon: Settings },
];

const ADMIN_NAV: NavItem[] = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard },
  { to: '/admin#merchants', label: 'Merchants', icon: Building2 },
  { to: '/admin#transactions', label: 'Transactions', icon: ArrowLeftRight },
  { to: '/admin#risk', label: 'Risk Alerts', icon: AlertTriangle },
  { to: '/admin#webhooks', label: 'Webhook Failures', icon: Webhook },
  { to: '/admin#settlements', label: 'Settlements', icon: Wallet },
  { to: '/admin#activity', label: 'Activity', icon: Activity },
];

function BrandMark({ variant }: { variant: 'merchant' | 'admin' }) {
  const Icon = variant === 'admin' ? ShieldCheck : Users;
  return (
    <div className="flex items-center gap-2.5 px-5 py-5">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600 text-white">
        <span className="text-lg font-bold">P</span>
      </div>
      <div className="leading-tight">
        <p className="text-sm font-semibold text-slate-900">PayNova</p>
        <p className="flex items-center gap-1 text-xs text-slate-500">
          <Icon size={11} />
          {variant === 'admin' ? 'PSP Admin' : 'Merchant'}
        </p>
      </div>
    </div>
  );
}

export function Sidebar({ variant }: { variant: 'merchant' | 'admin' }) {
  const nav = variant === 'admin' ? ADMIN_NAV : MERCHANT_NAV;

  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-slate-200 bg-white lg:flex">
      <BrandMark variant={variant} />
      <nav className="flex-1 space-y-1 px-3 py-2">
        {nav.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/admin'}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
                )
              }
            >
              <Icon size={18} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
      <div className="border-t border-slate-200 px-5 py-4">
        <p className="text-xs text-slate-400">Demo environment</p>
        <p className="text-xs text-slate-400">No real payments processed</p>
      </div>
    </aside>
  );
}
