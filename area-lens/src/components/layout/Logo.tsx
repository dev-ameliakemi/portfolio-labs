import { Aperture } from 'lucide-react';
import { cn } from '../../lib/format';

export function Logo({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand text-white shadow-sm">
        <Aperture className="h-5 w-5" aria-hidden="true" />
      </span>
      {!compact ? (
        <span className="text-lg font-semibold tracking-tight text-ink">
          Area<span className="text-brand">Lens</span>
        </span>
      ) : null}
    </span>
  );
}
