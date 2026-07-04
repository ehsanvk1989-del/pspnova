import { lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { MerchantLayout } from '../layouts/MerchantLayout';
import { AdminLayout } from '../layouts/AdminLayout';
import { CheckoutLayout } from '../layouts/CheckoutLayout';
// Entry points / core-flow pages stay eager so they feel instant.
import { Landing } from '../pages/Landing';
import { Login } from '../pages/Login';
import { Checkout } from '../pages/checkout/Checkout';

// Inner app pages are code-split so charts (Recharts) and heavier views load
// on demand rather than in the initial bundle.
const Dashboard = lazy(() =>
  import('../pages/merchant/Dashboard').then((m) => ({ default: m.Dashboard })),
);
const Transactions = lazy(() =>
  import('../pages/merchant/Transactions').then((m) => ({ default: m.Transactions })),
);
const TransactionDetails = lazy(() =>
  import('../pages/merchant/TransactionDetails').then((m) => ({
    default: m.TransactionDetails,
  })),
);
const PaymentLinks = lazy(() =>
  import('../pages/merchant/PaymentLinks').then((m) => ({ default: m.PaymentLinks })),
);
const ApiKeys = lazy(() =>
  import('../pages/merchant/ApiKeys').then((m) => ({ default: m.ApiKeys })),
);
const Webhooks = lazy(() =>
  import('../pages/merchant/Webhooks').then((m) => ({ default: m.Webhooks })),
);
const Balance = lazy(() =>
  import('../pages/merchant/Balance').then((m) => ({ default: m.Balance })),
);
const Settings = lazy(() =>
  import('../pages/merchant/Settings').then((m) => ({ default: m.Settings })),
);
const AdminPanel = lazy(() =>
  import('../pages/admin/AdminPanel').then((m) => ({ default: m.AdminPanel })),
);

export function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />

      {/* Merchant app */}
      <Route element={<MerchantLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/transactions/:transactionId" element={<TransactionDetails />} />
        <Route path="/payment-links" element={<PaymentLinks />} />
        <Route path="/api-keys" element={<ApiKeys />} />
        <Route path="/webhooks" element={<Webhooks />} />
        <Route path="/balance" element={<Balance />} />
        <Route path="/settings" element={<Settings />} />
      </Route>

      {/* Hosted checkout */}
      <Route element={<CheckoutLayout />}>
        <Route path="/checkout/:paymentId" element={<Checkout />} />
      </Route>

      {/* Admin console */}
      <Route element={<AdminLayout />}>
        <Route path="/admin" element={<AdminPanel />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
