import { Link } from 'react-router-dom';
import { TrendingUp } from 'lucide-react';
import type { Neighbourhood } from '../data/types';
import { cn, rentRange, signedPct } from '../lib/format';
import { Card } from './ui/Card';
import { ScoreRing } from './ui/ScoreRing';
import { Tag } from './ui/Badge';
import { SaveButton } from './SaveButton';

export function NeighbourhoodCard({
  neighbourhood: n,
  className,
}: {
  neighbourhood: Neighbourhood;
  className?: string;
}) {
  return (
    <Card interactive className={cn('relative flex flex-col gap-4', className)}>
      <SaveButton id={n.id} name={n.name} className="absolute right-4 top-4 z-10" />

      <div className="flex items-start justify-between gap-4 pr-10">
        <div className="min-w-0">
          <p className="text-xs font-medium text-ink-faint">
            {n.city}, {n.state}
          </p>
          <h3 className="mt-0.5 text-lg font-semibold text-ink">
            <Link
              to={`/area/${n.id}`}
              className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none"
            >
              {n.name}
            </Link>
          </h3>
          <p className="mt-1 line-clamp-2 text-sm text-ink-muted">{n.tagline}</p>
        </div>
        <ScoreRing score={n.overallScore} caption="Score" size={64} />
      </div>

      <div className="flex flex-wrap gap-1.5">
        {n.tags.slice(0, 3).map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>

      <div className="mt-auto flex items-end justify-between border-t border-line pt-3">
        <div>
          <p className="text-[0.7rem] font-medium uppercase tracking-wide text-ink-faint">
            Rent / year
          </p>
          <p className="text-sm font-semibold text-ink">{rentRange(n.rent.min, n.rent.max)}</p>
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted">
          <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
          {signedPct(n.rentTrendPct)} YoY
        </span>
      </div>
    </Card>
  );
}
