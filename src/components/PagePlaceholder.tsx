import type { ReactNode } from 'react';
import { Construction } from 'lucide-react';
import { Card } from './ui/Card';

interface PagePlaceholderProps {
  title: string;
  description?: string;
  phase?: string;
  children?: ReactNode;
}

/**
 * Titled placeholder used across Phase 1. Every route renders one of these
 * (except Login and Landing) so the shell and navigation are fully wired
 * before any business logic is built.
 */
export function PagePlaceholder({
  title,
  description,
  phase,
  children,
}: PagePlaceholderProps) {
  return (
    <div className="space-y-4">
      <Card>
        <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-50 text-primary-600">
            <Construction size={22} />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
            {description && (
              <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">
                {description}
              </p>
            )}
          </div>
          {phase && (
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
              Coming in {phase}
            </span>
          )}
        </div>
      </Card>
      {children}
    </div>
  );
}
