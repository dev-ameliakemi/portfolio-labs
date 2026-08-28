import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { Alert } from '../data/types';
import { cn } from '../lib/format';
import { toneClasses } from '../lib/tone';

export function AlertList({ alerts }: { alerts: Alert[] }) {
  if (alerts.length === 0) {
    return (
      <p className="rounded-xl bg-surface-muted px-4 py-6 text-center text-sm text-ink-muted">
        No new alerts. We'll flag changes as they happen.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-line">
      {alerts.map((alert) => {
        const t = toneClasses(alert.tone);
        return (
          <li key={alert.id}>
            <Link
              to={`/area/${alert.areaId}`}
              className="group flex items-start gap-3 py-3 transition-colors"
            >
              <span
                className={cn('mt-1.5 h-2 w-2 flex-none rounded-full', t.dot)}
                aria-hidden="true"
              />
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className="text-sm font-medium text-ink">{alert.title}</span>
                  <span className="text-xs text-ink-faint">· {alert.areaName}</span>
                </span>
                <span className="mt-0.5 block text-xs leading-5 text-ink-muted">
                  {alert.detail}
                </span>
                <span className="mt-1 block text-[0.7rem] text-ink-faint">{alert.time}</span>
              </span>
              <ChevronRight
                className="mt-1 h-4 w-4 flex-none text-ink-faint transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
