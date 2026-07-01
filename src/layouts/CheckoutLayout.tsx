import { Outlet } from 'react-router-dom';
import { Lock } from 'lucide-react';

export function CheckoutLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-100">
      <header className="flex h-14 items-center justify-between border-b border-slate-200 bg-white px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary-600 text-sm font-bold text-white">
            P
          </div>
          <span className="text-sm font-semibold text-slate-900">PayNova Checkout</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <Lock size={12} />
          Secure simulated checkout
        </div>
      </header>
      <main className="flex flex-1 items-start justify-center px-4 py-10">
        <Outlet />
      </main>
      <footer className="py-4 text-center text-xs text-slate-400">
        Demo environment — no real payment is processed.
      </footer>
    </div>
  );
}
