import { useState } from 'react';
import { Bike, BusFront, Car, CarFront, Footprints, Sparkles, type LucideIcon } from 'lucide-react';
import type { Neighbourhood } from '../../data/types';
import { DESTINATIONS, computeCommute } from '../../lib/commute';
import { cn } from '../../lib/format';
import { Chip } from '../ui/Chip';

const ICONS: Record<string, LucideIcon> = { CarFront, BusFront, Car, Bike, Footprints };

export function CommutePanel({ neighbourhood }: { neighbourhood: Neighbourhood }) {
  const [destId, setDestId] = useState(DESTINATIONS[0].id);
  const dest = DESTINATIONS.find((d) => d.id === destId) ?? DESTINATIONS[0];
  const result = computeCommute(neighbourhood, dest);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-ink-muted">Commute to</span>
        {DESTINATIONS.map((d) => (
          <Chip key={d.id} active={d.id === destId} onClick={() => setDestId(d.id)}>
            {d.name}
          </Chip>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-3 rounded-xl bg-accent-soft px-4 py-3">
        <Sparkles className="h-4 w-4 flex-none text-accent" aria-hidden="true" />
        <p className="text-sm text-ink-soft">
          Best option from <span className="font-medium text-ink">{neighbourhood.name}</span> is{' '}
          <span className="font-semibold text-ink">{result.best.label}</span> at about{' '}
          <span className="font-semibold text-ink">{result.best.minutes} min</span> in peak traffic.
        </p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {result.modes.map((mode) => {
          const Icon = ICONS[mode.icon] ?? Car;
          const isBest = mode.id === result.best.id;
          return (
            <div
              key={mode.id}
              className={cn(
                'rounded-xl border p-3',
                isBest ? 'border-accent/40 bg-accent-soft' : 'border-line bg-surface',
              )}
            >
              <Icon className={cn('h-4 w-4', isBest ? 'text-accent' : 'text-ink-muted')} aria-hidden="true" />
              <p className="mt-2 text-lg font-semibold tabular-nums text-ink">
                {mode.minutes}
                <span className="ml-0.5 text-xs font-normal text-ink-muted">min</span>
              </p>
              <p className="text-xs font-medium text-ink-soft">{mode.label}</p>
              <p className="mt-0.5 text-[0.7rem] leading-4 text-ink-faint">{mode.detail}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
