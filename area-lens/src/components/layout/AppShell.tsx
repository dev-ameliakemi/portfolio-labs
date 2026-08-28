import { Outlet, ScrollRestoration } from 'react-router-dom';
import { Logo } from './Logo';
import { Sidebar } from './Sidebar';
import { MobileNav } from './MobileNav';
import { SearchCommand } from './SearchCommand';

export function AppShell() {
  return (
    <div className="min-h-dvh bg-surface-muted">
      <Sidebar />

      <div className="md:pl-60">
        {/* Top bar */}
        <header className="sticky top-0 z-20 border-b border-line bg-surface/85 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
            <div className="md:hidden">
              <Logo compact />
            </div>
            <SearchCommand className="flex-1 md:max-w-md" />
            <div className="hidden items-center gap-2 sm:flex">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-sunken text-sm font-semibold text-ink-soft">
                AO
              </span>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 pb-24 pt-6 sm:px-6 md:pb-12">
          <Outlet />
        </main>
      </div>

      <MobileNav />
      <ScrollRestoration />
    </div>
  );
}
