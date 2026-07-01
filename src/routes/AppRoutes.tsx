import { Routes, Route, Navigate } from 'react-router-dom';
import { MerchantLayout } from '../layouts/MerchantLayout';
import { AdminLayout } from '../layouts/AdminLayout';
import { CheckoutLayout } from '../layouts/CheckoutLayout';
import { Landing } from '../pages/Landing';
import { Login } from '../pages/Login';
import { Dashboard } from '../pages/merchant/Dashboard';
import { Transactions } from '../pages/merchant/Transactions';
import { TransactionDetails } from '../pages/merchant/TransactionDetails';
import { PaymentLinks } from '../pages/merchant/PaymentLinks';
import { ApiKeys } from '../pages/merchant/ApiKeys';
import { Webhooks } from '../pages/merchant/Webhooks';
import { Balance } from '../pages/merchant/Balance';
import { Settings } from '../pages/merchant/Settings';
import { Checkout } from '../pages/checkout/Checkout';
import { AdminPanel } from '../pages/admin/AdminPanel';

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
