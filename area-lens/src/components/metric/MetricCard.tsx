import { useState } from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';
import type { Metric } from '../../data/types';
import { METRIC_META } from '../../data/metrics';
import { cn } from '../../lib/format';
import { toneClasses, TONE_HEX } from '../../lib/tone';
import { getIcon } from '../../lib/icons';
import { ScoreBar } from '../ui/ScoreBar';
import { Sparkline } from '../ui/Sparkline';
import { TrendPill } from '../ui/TrendPill';

export function MetricCard({ metric }: { metric: Metric }) {
  const [open, setOpen] = useState(false);
  const t = toneClasses(metric.tone);
  const Icon = getIcon(METRIC_META[metric.key].icon);
  const detailId = `metric-${metric.key}-detail`;

  return (
    <div className="rounded-xl border border-line bg-surface p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className={cn('flex h-8 w-8 items-center justify-center rounded-lg', t.bg)}>
            <Icon className={cn('h-4 w-4', t.text)} aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-medium text-ink">{metric.label}</p>
            <p className={cn('text-xs font-medium', t.text)}>{metric.level}</p>
          </div>
        </div>
        <span className="text-lg font-semibold tabular-nums text-ink">{metric.score}</span>
      </div>

      <div className="mt-3">
        <ScoreBar score={metric.score} tone={metric.tone} height="sm" />
      </div>

      <div className="mt-3 flex items-center justify-between">
        <TrendPill trend={metric.trend} />
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={detailId}
          className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink"
        >
          AI insight
          <ChevronDown
            className={cn('h-3.5 w-3.5 transition-transform', open && 'rotate-180')}
            aria-hidden="true"
          />
        </button>
      </div>

      {open ? (
        <div id={detailId} className="mt-3 border-t border-line pt-3 animate-fade-up">
          <div className="flex items-center justify-between">
            <span className="text-[0.7rem] font-semibold uppercase tracking-wide text-ink-faint">
              12-month trend
            </span>
            <Sparkline
              data={metric.history}
              width={96}
              height={28}
              color={TONE_HEX[metric.tone]}
            />
          </div>
          <p className="mt-2 flex gap-1.5 text-xs leading-5 text-ink-soft">
            <Sparkles className="mt-0.5 h-3.5 w-3.5 flex-none text-accent" aria-hidden="true" />
            <span>{metric.prediction}</span>
          </p>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-[0.7rem] font-medium text-ink-faint">Confidence</span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-sunken">
              <div
                className="h-full rounded-full bg-accent"
                style={{ width: `${metric.confidence}%` }}
              />
            </div>
            <span className="text-[0.7rem] font-medium tabular-nums text-ink-muted">
              {metric.confidence}%
            </span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
