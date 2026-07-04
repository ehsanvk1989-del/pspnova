import { NavLink, Link, useLocation } from 'react-router-dom';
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
  X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '../utils/cn';

interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
}

export type SidebarVariant = 'merchant' | 'admin';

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

function BrandMark({ variant }: { variant: SidebarVariant }) {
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

const ACTIVE_CLASS =
  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors bg-primary-50 text-primary-700';
const INACTIVE_CLASS =
  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors text-slate-600 hover:bg-slate-100 hover:text-slate-900';

function SidebarContent({
  variant,
  onNavigate,
}: {
  variant: SidebarVariant;
  onNavigate?: () => void;
}) {
  const nav = variant === 'admin' ? ADMIN_NAV : MERCHANT_NAV;
  const location = useLocation();

  return (
    <>
      <BrandMark variant={variant} />
      <nav className="flex-1 space-y-1 px-3 py-2">
        {nav.map((item) => {
          const Icon = item.icon;

          // Admin items are same-route hash anchors, so drive the active state
          // and scrolling from the current hash rather than NavLink's pathname
          // match (which would light up every admin item at once).
          if (variant === 'admin') {
            const isActive =
              item.to === '/admin'
                ? location.hash === ''
                : item.to === `/admin${location.hash}`;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={onNavigate}
                className={isActive ? ACTIVE_CLASS : INACTIVE_CLASS}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          }

          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onNavigate}
              className={({ isActive }) =>
                isActive ? ACTIVE_CLASS : INACTIVE_CLASS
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
    </>
  );
}

/** Fixed desktop rail (lg and up). */
export function Sidebar({ variant }: { variant: SidebarVariant }) {
  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-slate-200 bg-white lg:flex">
      <SidebarContent variant={variant} />
    </aside>
  );
}

/** Slide-in drawer for mobile/tablet (below lg). */
export function MobileNav({
  variant,
  open,
  onClose,
}: {
  variant: SidebarVariant;
  open: boolean;
  onClose: () => void;
}) {
  return (
    <div
      className={cn(
        'fixed inset-0 z-50 lg:hidden',
        open ? 'pointer-events-auto' : 'pointer-events-none',
      )}
      aria-hidden={!open}
    >
      <div
        className={cn(
          'absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity',
          open ? 'opacity-100' : 'opacity-0',
        )}
        onClick={onClose}
      />
      <aside
        className={cn(
          'absolute inset-y-0 left-0 flex w-64 flex-col border-r border-slate-200 bg-white shadow-xl transition-transform duration-200',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <button
          onClick={onClose}
          className="absolute right-3 top-4 rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          aria-label="Close menu"
        >
          <X size={18} />
        </button>
        <SidebarContent variant={variant} onNavigate={onClose} />
      </aside>
    </div>
  );
}
