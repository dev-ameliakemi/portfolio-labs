import { Outlet, ScrollRestoration } from 'react-router-dom';
import { TopNav } from './TopNav';

export function AppShell() {
  return (
    <div className="flex h-dvh flex-col bg-surface-muted">
      <TopNav />
      <main className="relative min-h-0 flex-1">
        <Outlet />
      </main>
      <ScrollRestoration />
    </div>
  );
}
