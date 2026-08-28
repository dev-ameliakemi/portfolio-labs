import type { LucideIcon } from 'lucide-react';
import type { Tone } from '../data/types';
import { cn } from '../lib/format';
import { toneClasses } from '../lib/tone';
import { Card } from './ui/Card';

export function StatTile({
  label,
  value,
  sub,
  icon: Icon,
  tone,
}: {
  label: string;
  value: string;
  sub?: string;
  icon: LucideIcon;
  tone?: Tone;
}) {
  const t = tone ? toneClasses(tone) : null;
  return (
    <Card className="flex items-start gap-3">
      <span
        className={cn(
          'flex h-10 w-10 flex-none items-center justify-center rounded-xl',
          t ? t.bg : 'bg-surface-sunken',
        )}
      >
        <Icon className={cn('h-5 w-5', t ? t.text : 'text-ink-soft')} aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-medium text-ink-faint">{label}</p>
        <p className="mt-0.5 text-xl font-semibold tabular-nums text-ink">{value}</p>
        {sub ? <p className="text-xs text-ink-muted">{sub}</p> : null}
      </div>
    </Card>
  );
}
