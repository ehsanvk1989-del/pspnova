import { Check, Clock, X, Circle } from 'lucide-react';
import type { TransactionTimelineEntry } from '../types';
import { cn } from '../utils/cn';
import { formatDateTime } from '../utils/format';

const ICON = {
  done: Check,
  current: Clock,
  failed: X,
  upcoming: Circle,
};

const RING = {
  done: 'bg-success-500 text-white',
  current: 'bg-primary-600 text-white',
  failed: 'bg-danger-500 text-white',
  upcoming: 'bg-slate-100 text-slate-400',
};

export function Timeline({ entries }: { entries: TransactionTimelineEntry[] }) {
  return (
    <ol className="space-y-0">
      {entries.map((entry, i) => {
        const Icon = ICON[entry.status];
        const isLast = i === entries.length - 1;
        return (
          <li key={`${entry.label}-${i}`} className="relative flex gap-3 pb-6 last:pb-0">
            {!isLast && (
              <span
                className="absolute left-[11px] top-6 h-full w-px bg-slate-200"
                aria-hidden
              />
            )}
            <span
              className={cn(
                'relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full',
                RING[entry.status],
              )}
            >
              <Icon size={13} />
            </span>
            <div className="-mt-0.5">
              <p
                className={cn(
                  'text-sm font-medium',
                  entry.status === 'upcoming' ? 'text-slate-400' : 'text-slate-900',
                )}
              >
                {entry.label}
              </p>
              <p className="text-xs text-slate-500">{formatDateTime(entry.timestamp)}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
