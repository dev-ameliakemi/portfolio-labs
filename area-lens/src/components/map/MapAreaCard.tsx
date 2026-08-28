import { Link } from 'react-router-dom';
import { ArrowRight, GitCompareArrows, MapPin } from 'lucide-react';
import type { Neighbourhood } from '../../data/types';
import { cn, nairaCompact } from '../../lib/format';
import { toneClasses } from '../../lib/tone';
import { SaveButton } from '../SaveButton';

function metric(n: Neighbourhood, key: string) {
  return n.metrics.find((m) => m.key === key);
}

export function MapAreaCard({ neighbourhood: n }: { neighbourhood: Neighbourhood }) {
  const electricity = metric(n, 'electricity');
  const flood = metric(n, 'flood');
  const topTag = n.tags[0] ? n.tags[0][0].toUpperCase() + n.tags[0].slice(1) : 'Neighbourhood';

  return (
    <div className="w-[min(92vw,30rem)] rounded-2xl border border-line bg-surface p-4 shadow-pop">
      <div className="flex items-start gap-3">
        <span className="flex h-14 w-14 flex-none items-center justify-center rounded-xl bg-gradient-to-br from-risk-safe/30 via-accent-soft to-brand-tint text-ink-soft">
          <MapPin className="h-6 w-6" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-brand-tint px-2 py-0.5 text-[0.7rem] font-semibold text-brand">
              {topTag}
            </span>
            <span className="text-xs text-ink-faint">{n.city}</span>
          </div>
          <h3 className="mt-1 text-lg font-semibold text-ink">{n.name}</h3>
          <p className="truncate text-sm text-ink-muted">{n.tagline}</p>
        </div>
        <span className="flex flex-none flex-col items-center rounded-xl bg-ink px-3 py-1.5 text-white">
          <span className="text-lg font-bold leading-none tabular-nums">{n.overallScore}%</span>
          <span className="text-[0.6rem] uppercase tracking-wide text-white/70">Score</span>
        </span>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        <Stat label="Electricity" value={electricity?.level ?? '—'} tone={electricity?.tone} />
        <Stat label="Flood risk" value={flood?.level ?? '—'} tone={flood?.tone} />
        <Stat label="1-bed rent" value={`${nairaCompact(n.rent.min)}/yr`} />
      </div>

      <div className="mt-3 flex items-center gap-2">
        <Link
          to={`/area/${n.id}`}
          className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          View Full Area Intelligence Report
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <SaveButton id={n.id} name={n.name} className="h-11 w-11" />
        <Link
          to={`/compare?a=${n.id}`}
          aria-label={`Compare ${n.name}`}
          className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-line text-ink-muted transition-colors hover:border-line-strong hover:text-ink"
        >
          <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: 'safe' | 'moderate' | 'high';
}) {
  const t = tone ? toneClasses(tone) : null;
  return (
    <div className="rounded-xl bg-surface-muted px-3 py-2 text-center">
      <p className="text-[0.65rem] font-medium uppercase tracking-wide text-ink-faint">{label}</p>
      <p className={cn('mt-0.5 truncate text-sm font-semibold', t ? t.text : 'text-ink')}>
        {value}
      </p>
    </div>
  );
}
