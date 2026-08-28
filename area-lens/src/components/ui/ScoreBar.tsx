import type { Tone } from '../../data/types';
import { cn } from '../../lib/format';
import { toneClasses, toneForScore } from '../../lib/tone';

type ScoreBarProps = {
  score: number;
  tone?: Tone;
  className?: string;
  height?: 'sm' | 'md';
};

export function ScoreBar({ score, tone, className, height = 'md' }: ScoreBarProps) {
  const resolved = tone ?? toneForScore(score);
  const t = toneClasses(resolved);
  const clamped = Math.max(0, Math.min(100, score));

  return (
    <div
      className={cn(
        'w-full overflow-hidden rounded-full bg-surface-sunken',
        height === 'sm' ? 'h-1.5' : 'h-2',
        className,
      )}
      role="meter"
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn('h-full rounded-full transition-[width] duration-700 ease-smooth', t.bar)}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
