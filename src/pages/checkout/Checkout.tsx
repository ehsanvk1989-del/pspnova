import { useParams, Link } from 'react-router-dom';
import { Construction } from 'lucide-react';
import { Button } from '../../components/ui/Button';

// Phase 1 placeholder inside CheckoutLayout. The full hosted checkout with the
// payment-method selector, disabled card placeholders and simulation buttons is
// built in Phase 3.
export function Checkout() {
  const { paymentId } = useParams();
  return (
    <div className="w-full max-w-md">
      <div className="surface-card p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-50 text-primary-600">
          <Construction size={22} />
        </div>
        <h1 className="mt-4 text-lg font-semibold text-slate-900">
          Hosted Checkout
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Checkout for <span className="id-chip">{paymentId}</span> will render
          here in Phase 3, with a payment-method selector, disabled card
          placeholders and simulation buttons.
        </p>
        <span className="mt-4 inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
          Coming in Phase 3
        </span>
        <div className="mt-6">
          <Link to="/dashboard">
            <Button variant="outline" fullWidth>
              Return to merchant
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
