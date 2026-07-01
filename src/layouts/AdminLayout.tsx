import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';

export function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar variant="admin" />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          title="Platform Overview"
          subtitle="PayNova PSP — internal operator console"
          variant="admin"
        />
        <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
