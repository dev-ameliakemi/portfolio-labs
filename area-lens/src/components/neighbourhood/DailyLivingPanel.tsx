import type { Neighbourhood } from '../../data/types';
import { RadarChart } from '../charts/RadarChart';
import { ScoreRing } from '../ui/ScoreRing';
import { toneForScore, toneClasses } from '../../lib/tone';
import { cn } from '../../lib/format';

export function DailyLivingPanel({ neighbourhood }: { neighbourhood: Neighbourhood }) {
  const data = neighbourhood.dailyLiving;

  return (
    <div className="grid items-center gap-6 sm:grid-cols-[auto_1fr]">
      <div className="flex flex-col items-center gap-3">
        <RadarChart data={data} size={188} />
        <div className="flex items-center gap-2">
          <ScoreRing score={neighbourhood.happiness} size={44} stroke={4} />
          <div>
            <p className="text-sm font-semibold text-ink">{neighbourhood.happiness}/100</p>
            <p className="text-xs text-ink-muted">Happiness score</p>
          </div>
        </div>
      </div>

      <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
        {data.map((d) => {
          const t = toneClasses(toneForScore(d.score));
          return (
            <li key={d.key} className="flex items-center gap-3">
              <span className="w-24 flex-none text-sm text-ink-soft">{d.label}</span>
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-sunken">
                <span
                  className={cn('block h-full rounded-full', t.bar)}
                  style={{ width: `${d.score}%` }}
                />
              </span>
              <span className="w-8 flex-none text-right text-sm font-medium tabular-nums text-ink">
                {d.score}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
