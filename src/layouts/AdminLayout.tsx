import { Suspense, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar, MobileNav } from '../components/Sidebar';
import { Header } from '../components/Header';
import { PageSkeleton } from '../components/PageSkeleton';

export function AdminLayout() {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar variant="admin" />
      <MobileNav variant="admin" open={navOpen} onClose={() => setNavOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          title="Platform Overview"
          subtitle="PayNova PSP — internal operator console"
          variant="admin"
          onMenuClick={() => setNavOpen(true)}
        />
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
          <Suspense fallback={<PageSkeleton />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
}
