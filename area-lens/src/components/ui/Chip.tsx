import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '../../lib/format';

type ChipProps = {
  active?: boolean;
  onClick?: () => void;
  icon?: LucideIcon;
  variant?: 'ink' | 'brand';
  children: ReactNode;
  className?: string;
};

export function Chip({
  active = false,
  onClick,
  icon: Icon,
  variant = 'ink',
  children,
  className,
}: ChipProps) {
  const activeClasses =
    variant === 'brand'
      ? 'border-brand bg-brand-tint text-brand'
      : 'border-ink bg-ink text-white';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors duration-200',
        active
          ? activeClasses
          : 'border-line-strong bg-surface text-ink-soft hover:border-ink/40 hover:text-ink',
        className,
      )}
    >
      {Icon ? <Icon className="h-4 w-4" aria-hidden="true" /> : null}
      {children}
    </button>
  );
}
