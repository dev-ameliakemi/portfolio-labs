import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react';
import type { Trend } from '../../data/types';
import { cn } from '../../lib/format';

/**
 * A rising metric is good (green), a falling one is a concern (red) — this
 * matches our convention that every score is "higher is better".
 */
export function TrendPill({
  trend,
  label,
  className,
}: {
  trend: Trend;
  label?: string;
  className?: string;
}) {
  const config = {
    up: { Icon: ArrowUpRight, text: 'text-risk-safe', word: 'Improving' },
    down: { Icon: ArrowDownRight, text: 'text-risk-high', word: 'Declining' },
    flat: { Icon: Minus, text: 'text-ink-muted', word: 'Stable' },
  }[trend];

  return (
    <span
      className={cn('inline-flex items-center gap-1 text-xs font-medium', config.text, className)}
    >
      <config.Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {label ?? config.word}
    </span>
  );
}
