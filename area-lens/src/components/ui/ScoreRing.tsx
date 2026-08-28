import { TONE_HEX, toneForScore } from '../../lib/tone';
import { cn } from '../../lib/format';

type ScoreRingProps = {
  score: number;
  size?: number;
  stroke?: number;
  /** Small caption under the number. */
  caption?: string;
  className?: string;
};

export function ScoreRing({
  score,
  size = 72,
  stroke = 6,
  caption,
  className,
}: ScoreRingProps) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, score));
  const dash = (clamped / 100) * circumference;
  const color = TONE_HEX[toneForScore(clamped)];

  return (
    <div
      className={cn('relative inline-flex items-center justify-center', className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#EDEDED"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference}`}
          style={{ transition: 'stroke-dasharray 0.7s cubic-bezier(0.16,1,0.3,1)' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className="font-semibold tabular-nums text-ink"
          style={{ fontSize: size * 0.28 }}
        >
          {Math.round(clamped)}
        </span>
        {caption ? (
          <span className="text-[0.6rem] font-medium uppercase tracking-wide text-ink-faint">
            {caption}
          </span>
        ) : null}
      </div>
    </div>
  );
}
