import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Globe,
  CreditCard,
  Wallet,
  Building2,
  Bitcoin,
  Webhook,
  BarChart3,
  Link2,
  Check,
} from 'lucide-react';
import { Button } from '../components/ui/Button';

const METHODS = [
  { icon: CreditCard, label: 'Cards' },
  { icon: Wallet, label: 'Apple & Google Pay' },
  { icon: Building2, label: 'Bank transfer' },
  { icon: Bitcoin, label: 'Crypto' },
];

const BENEFITS = [
  {
    icon: Zap,
    title: 'Go live in minutes',
    text: 'Drop-in hosted checkout and payment links — no PCI scope to manage.',
  },
  {
    icon: Globe,
    title: 'Global coverage',
    text: 'Accept USD, EUR, GBP and AED across cards, wallets, bank and crypto.',
  },
  {
    icon: BarChart3,
    title: 'Insightful dashboards',
    text: 'Track volume, success rate and settlements in real time.',
  },
  {
    icon: ShieldCheck,
    title: 'Built-in risk tooling',
    text: 'Risk scoring, alerts and a full operator console out of the box.',
  },
];

const API_FEATURES = [
  'RESTful API with predictable resources',
  'Signed webhooks for every payment event',
  'Publishable and secret API keys',
  'Idempotent, well-documented endpoints',
];

function TopNav() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600 text-lg font-bold text-white">
            P
          </div>
          <span className="text-lg font-semibold text-slate-900">PayNova</span>
        </div>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <a href="#methods" className="hover:text-slate-900">Payments</a>
          <a href="#benefits" className="hover:text-slate-900">Platform</a>
          <a href="#developers" className="hover:text-slate-900">Developers</a>
        </nav>
        <Link to="/login">
          <Button size="sm">Open Demo Dashboard</Button>
        </Link>
      </div>
    </header>
  );
}

function DashboardPreview() {
  return (
    <div className="relative mx-auto mt-14 max-w-4xl">
      <div className="absolute inset-x-8 -top-6 h-24 rounded-full bg-primary-200/40 blur-3xl" />
      <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card-hover">
        <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="ml-3 text-xs text-slate-400">app.paynova.com/dashboard</span>
        </div>
        <div className="grid grid-cols-3 gap-3 p-4">
          {[
            { label: 'Volume', value: '$1.28M' },
            { label: 'Success rate', value: '94.2%' },
            { label: 'Available', value: '$128.4K' },
          ].map((s) => (
            <div key={s.label} className="rounded-lg border border-slate-200 p-3">
              <p className="text-xs text-slate-500">{s.label}</p>
              <p className="mt-1 text-lg font-semibold text-slate-900">{s.value}</p>
            </div>
          ))}
        </div>
        <div className="px-4 pb-4">
          <div className="flex h-32 items-end gap-1.5 rounded-lg border border-slate-200 p-3">
            {[38, 52, 44, 61, 55, 72, 66, 80, 74, 90, 85, 96].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-primary-500/80"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Landing() {
  return (
    <div className="min-h-screen bg-white">
      <TopNav />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-6 pb-4 pt-16 text-center sm:pt-24">
          <span className="mb-5 inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700">
            <Zap size={12} /> Payments infrastructure for modern businesses
          </span>
          <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
            Accept payments the world over, with one integration.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            PayNova is a complete payment service provider platform — hosted
            checkout, payment links, settlements, risk tooling and a full
            operator console.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/login">
              <Button size="lg" rightIcon={<ArrowRight size={18} />}>
                Open Demo Dashboard
              </Button>
            </Link>
            <a href="#developers">
              <Button size="lg" variant="outline">
                View developer tools
              </Button>
            </a>
          </div>
          <DashboardPreview />
        </div>
      </section>

      {/* Methods */}
      <section id="methods" className="border-t border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-center text-sm font-semibold uppercase tracking-wide text-slate-500">
            One integration, every way to pay
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {METHODS.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-3 rounded-lg border border-slate-200 bg-white p-6"
              >
                <Icon className="text-primary-600" size={24} />
                <span className="text-sm font-medium text-slate-700">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              Everything you need to move money
            </h2>
            <p className="mt-3 text-slate-600">
              From the first payment to daily settlements, PayNova gives your
              team the tooling to scale with confidence.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="surface-card p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                  <Icon size={20} />
                </span>
                <h3 className="mt-4 text-base font-semibold text-slate-900">{title}</h3>
                <p className="mt-1.5 text-sm text-slate-500">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* API-first */}
      <section id="developers" className="border-t border-slate-200 bg-slate-900 py-20 text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-primary-200">
              <Webhook size={12} /> API-first by design
            </span>
            <h2 className="mt-5 text-3xl font-bold tracking-tight">
              Built for developers, loved by finance teams
            </h2>
            <p className="mt-4 text-slate-300">
              Ship payments with clean primitives — payment links, webhooks and
              scoped API keys — then hand finance a console they can actually use.
            </p>
            <ul className="mt-6 space-y-3">
              {API_FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary-500/20 text-primary-300">
                    <Check size={12} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link to="/login">
                <Button size="lg" leftIcon={<Link2 size={18} />}>
                  Explore the demo
                </Button>
              </Link>
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-slate-950/60 p-5 font-mono text-sm shadow-xl">
            <div className="mb-3 flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
            </div>
            <pre className="overflow-x-auto text-slate-300">
              <span className="text-slate-500"># Create a payment link</span>
              {'\n'}
              <span className="text-primary-300">POST</span> /v1/payment_links
              {'\n\n'}
              {'{'}
              {'\n'}  <span className="text-emerald-300">"amount"</span>: 149.00,
              {'\n'}  <span className="text-emerald-300">"currency"</span>: <span className="text-amber-300">"USD"</span>,
              {'\n'}  <span className="text-emerald-300">"order_id"</span>: <span className="text-amber-300">"ord_88291"</span>
              {'\n'}
              {'}'}
              {'\n\n'}
              <span className="text-slate-500"># → checkout at /checkout/pay_4f72ab</span>
            </pre>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <div className="rounded-2xl bg-primary-600 px-8 py-14 text-center text-white">
            <h2 className="text-3xl font-bold tracking-tight">
              Ready to see PayNova in action?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-primary-100">
              Jump straight into the interactive demo — no signup, no card required.
            </p>
            <div className="mt-8">
              <Link to="/login">
                <Button
                  size="lg"
                  variant="secondary"
                  rightIcon={<ArrowRight size={18} />}
                >
                  Open Demo Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-sm text-slate-400 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-primary-600 text-xs font-bold text-white">
              P
            </div>
            <span>PayNova</span>
          </div>
          <p>Frontend demo — no real payments are processed.</p>
        </div>
      </footer>
    </div>
  );
}
