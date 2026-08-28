import type { HTMLAttributes } from 'react';
import { cn } from '../../lib/format';

type CardProps = HTMLAttributes<HTMLDivElement> & {
  interactive?: boolean;
  padded?: boolean;
};

export function Card({ className, interactive, padded = true, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-line bg-surface shadow-card',
        padded && 'p-5',
        interactive &&
          'transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:shadow-card-hover',
        className,
      )}
      {...props}
    />
  );
}

export function CardTitle({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h3 className={cn('text-sm font-semibold text-ink', className)}>{children}</h3>
  );
}

export function SectionLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        'text-[0.7rem] font-semibold uppercase tracking-wider text-ink-faint',
        className,
      )}
    >
      {children}
    </p>
  );
}
