import { useNavigate } from 'react-router-dom';
import { Store, ShieldCheck, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';

// Login is VISUAL ONLY. There is no authentication — the two buttons simply
// route into the merchant app or the admin console.
export function Login() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-600 text-xl font-bold text-white">
            P
          </div>
          <h1 className="mt-4 text-xl font-semibold text-slate-900">
            Welcome to PayNova
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Choose a perspective to explore the demo
          </p>
        </div>

        <div className="surface-card space-y-3 p-6">
          <button
            onClick={() => navigate('/dashboard')}
            className="group flex w-full items-center gap-4 rounded-lg border border-slate-200 p-4 text-left transition-colors hover:border-primary-300 hover:bg-primary-50/50"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100 text-primary-700">
              <Store size={20} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-slate-900">
                Continue as Merchant
              </p>
              <p className="text-sm text-slate-500">
                Dashboard, transactions, payment links & more
              </p>
            </div>
            <ArrowRight
              size={18}
              className="text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-primary-600"
            />
          </button>

          <button
            onClick={() => navigate('/admin')}
            className="group flex w-full items-center gap-4 rounded-lg border border-slate-200 p-4 text-left transition-colors hover:border-primary-300 hover:bg-primary-50/50"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white">
              <ShieldCheck size={20} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-slate-900">
                Continue as PSP Admin
              </p>
              <p className="text-sm text-slate-500">
                Platform-wide operator console
              </p>
            </div>
            <ArrowRight
              size={18}
              className="text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-primary-600"
            />
          </button>
        </div>

        <div className="mt-6 text-center">
          <Button variant="ghost" size="sm" onClick={() => navigate('/')}>
            ← Back to home
          </Button>
        </div>

        <p className="mt-4 text-center text-xs text-slate-400">
          No password required. This is a frontend demo with no real
          authentication.
        </p>
      </div>
    </div>
  );
}
