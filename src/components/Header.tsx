import { Link } from 'react-router-dom';
import { Bell, LogOut, Search, Menu } from 'lucide-react';
import { Badge } from './ui/Badge';

interface HeaderProps {
  title: string;
  subtitle?: string;
  merchantName?: string;
  variant?: 'merchant' | 'admin';
  onMenuClick?: () => void;
}

export function Header({
  title,
  subtitle,
  merchantName,
  variant = 'merchant',
  onMenuClick,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-slate-200 bg-white/80 px-4 backdrop-blur sm:px-6">
      <div className="flex min-w-0 items-center gap-2">
        <button
          onClick={onMenuClick}
          className="-ml-1 rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
        <div className="min-w-0">
          <h1 className="truncate text-base font-semibold text-slate-900 sm:text-lg">
            {title}
          </h1>
          {subtitle && (
            <p className="hidden truncate text-sm text-slate-500 sm:block">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <div className="relative hidden md:block">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            disabled
            placeholder="Search…"
            className="h-9 w-56 rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm text-slate-500 placeholder:text-slate-400"
          />
        </div>
        <Badge tone="warning" dot>
          Demo
        </Badge>
        <button
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          aria-label="Notifications"
        >
          <Bell size={18} />
        </button>
        <div className="hidden items-center gap-2 sm:flex">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-700">
            {(merchantName ?? (variant === 'admin' ? 'PSP' : 'M')).charAt(0)}
          </div>
          <span className="max-w-[10rem] truncate text-sm font-medium text-slate-700">
            {merchantName ?? (variant === 'admin' ? 'PSP Operator' : 'Merchant')}
          </span>
        </div>
        <Link
          to="/login"
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          aria-label="Exit demo"
          title="Exit to login"
        >
          <LogOut size={18} />
        </Link>
      </div>
    </header>
  );
}
