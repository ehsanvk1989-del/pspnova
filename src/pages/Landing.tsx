import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Zap, Globe } from 'lucide-react';
import { Button } from '../components/ui/Button';

// Phase 1 keeps Landing as a simple placeholder with a CTA to /login.
// The full marketing page is built in Phase 2.
export function Landing() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <header className="flex h-16 items-center justify-between px-6 lg:px-10">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600 text-lg font-bold text-white">
            P
          </div>
          <span className="text-lg font-semibold text-slate-900">PayNova</span>
        </div>
        <Link to="/login">
          <Button variant="outline" size="sm">
            Sign in
          </Button>
        </Link>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-6 py-16 text-center">
        <span className="mb-5 inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700">
          <Zap size={12} /> Payments infrastructure for modern businesses
        </span>
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Accept payments the world over, with one integration.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-slate-600">
          PayNova is a payment service provider platform demo — hosted checkout,
          payment links, settlements, and a full operator console.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link to="/login">
            <Button size="lg" rightIcon={<ArrowRight size={18} />}>
              Open Demo Dashboard
            </Button>
          </Link>
        </div>

        <div className="mt-14 grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { icon: Globe, label: 'Global methods', text: 'Cards, wallets, bank & crypto' },
            { icon: Zap, label: 'API-first', text: 'Links, webhooks & keys built in' },
            { icon: ShieldCheck, label: 'Operator console', text: 'Full platform oversight' },
          ].map(({ icon: Icon, label, text }) => (
            <div key={label} className="surface-card p-5 text-left">
              <Icon className="text-primary-600" size={20} />
              <p className="mt-3 text-sm font-semibold text-slate-900">{label}</p>
              <p className="mt-0.5 text-sm text-slate-500">{text}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="py-6 text-center text-xs text-slate-400">
        Frontend demo — no real payments are processed.
      </footer>
    </div>
  );
}
