import { CreditCard, Apple, Landmark, Bitcoin, Wallet } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { PaymentMethod } from '../types';
import { cn } from '../utils/cn';

interface Option {
  value: PaymentMethod;
  label: string;
  icon: LucideIcon;
}

const OPTIONS: Option[] = [
  { value: 'card', label: 'Card', icon: CreditCard },
  { value: 'apple_pay', label: 'Apple Pay', icon: Apple },
  { value: 'google_pay', label: 'Google Pay', icon: Wallet },
  { value: 'bank_transfer', label: 'Bank Transfer', icon: Landmark },
  { value: 'crypto', label: 'Crypto', icon: Bitcoin },
];

interface PaymentMethodSelectorProps {
  value: PaymentMethod;
  onChange: (method: PaymentMethod) => void;
}

export function PaymentMethodSelector({
  value,
  onChange,
}: PaymentMethodSelectorProps) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      {OPTIONS.map(({ value: v, label, icon: Icon }) => {
        const active = v === value;
        return (
          <button
            key={v}
            type="button"
            onClick={() => onChange(v)}
            className={cn(
              'flex items-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors',
              active
                ? 'border-primary-500 bg-primary-50 text-primary-700 ring-1 ring-primary-500'
                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50',
            )}
          >
            <Icon size={16} />
            {label}
          </button>
        );
      })}
    </div>
  );
}
