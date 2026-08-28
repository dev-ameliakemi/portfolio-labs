import type { ReactNode } from 'react';

/** Scrollable wrapper for standard (non-map) pages. */
export function PageContainer({ children }: { children: ReactNode }) {
  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-6 sm:px-6">{children}</div>
    </div>
  );
}
