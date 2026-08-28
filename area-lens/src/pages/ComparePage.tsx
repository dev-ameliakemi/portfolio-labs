import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Sparkles } from 'lucide-react';
import { metricScore, neighbourhoods } from '../data/neighbourhoods';
import { METRIC_META, METRIC_ORDER } from '../data/metrics';
import type { MetricKey, Neighbourhood } from '../data/types';
import { cn, rentRange } from '../lib/format';
import { PageHeader } from '../components/PageHeader';
import { Card } from '../components/ui/Card';
import { Panel } from '../components/ui/Panel';
import { ScoreRing } from '../components/ui/ScoreRing';
import { ScoreBar } from '../components/ui/ScoreBar';

const KEY_METRICS: MetricKey[] = METRIC_ORDER.slice(0, 10);

function advantages(a: Neighbourhood, b: Neighbourhood): string[] {
  return KEY_METRICS.map((k) => ({ k, diff: metricScore(a, k) - metricScore(b, k) }))
    .filter((x) => x.diff >= 8)
    .sort((x, y) => y.diff - x.diff)
    .slice(0, 3)
    .map((x) => METRIC_META[x.k].label.toLowerCase().replace(' reliability', '').replace(' conditions', '').replace(' access', ''));
}

export function ComparePage() {
  const [params] = useSearchParams();
  const initialA = params.get('a') && neighbourhoods.some((n) => n.id === params.get('a'))
    ? (params.get('a') as string)
    : neighbourhoods[0].id;
  const [aId, setAId] = useState(initialA);
  const [bId, setBId] = useState(
    neighbourhoods.find((n) => n.id !== initialA)?.id ?? neighbourhoods[1].id,
  );

  const a = neighbourhoods.find((n) => n.id === aId) ?? neighbourhoods[0];
  const b = neighbourhoods.find((n) => n.id === bId) ?? neighbourhoods[1];

  const aAdv = advantages(a, b);
  const bAdv = advantages(b, a);
  const leader = a.overallScore === b.overallScore ? null : a.overallScore > b.overallScore ? a : b;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Compare areas"
        subtitle="See two neighbourhoods side by side across every indicator."
      />

      {/* Pickers + score heads */}
      <div className="grid gap-4 sm:grid-cols-2">
        {[
          { area: a, id: aId, set: setAId, other: bId },
          { area: b, id: bId, set: setBId, other: aId },
        ].map(({ area, id, set, other }, i) => (
          <Card key={i} className="flex items-center gap-4">
            <ScoreRing score={area.overallScore} size={64} caption="Score" />
            <div className="min-w-0 flex-1">
              <select
                value={id}
                onChange={(e) => set(e.target.value)}
                className="w-full rounded-lg border border-line-strong bg-surface px-2 py-1.5 text-sm font-medium text-ink focus:border-accent focus:outline-none"
                aria-label={i === 0 ? 'First area' : 'Second area'}
              >
                {neighbourhoods.map((n) => (
                  <option key={n.id} value={n.id} disabled={n.id === other}>
                    {n.name}
                  </option>
                ))}
              </select>
              <p className="mt-1.5 truncate text-xs text-ink-muted">{area.tagline}</p>
              <p className="mt-1 text-xs font-medium text-ink-soft">
                {rentRange(area.rent.min, area.rent.max)} / yr
              </p>
            </div>
          </Card>
        ))}
      </div>

      {/* Metric comparison */}
      <Panel title="Head to head" description="Higher is better on every row">
        <div className="space-y-2.5">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 pb-1 text-xs font-medium text-ink-faint">
            <span className="text-right">{a.name}</span>
            <span className="w-24 text-center sm:w-28">Indicator</span>
            <span>{b.name}</span>
          </div>
          {KEY_METRICS.map((key) => {
            const av = metricScore(a, key);
            const bv = metricScore(b, key);
            const aWins = av > bv;
            const bWins = bv > av;
            return (
              <div key={key} className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                <div className="flex items-center justify-end gap-2">
                  <span className={cn('text-sm tabular-nums', aWins ? 'font-semibold text-ink' : 'text-ink-muted')}>
                    {av}
                  </span>
                  <div className="w-20 sm:w-28">
                    <ScoreBar score={av} height="sm" />
                  </div>
                  {aWins ? <Check className="h-3.5 w-3.5 text-brand" aria-hidden="true" /> : <span className="w-3.5" />}
                </div>
                <span className="w-24 text-center text-xs text-ink-soft sm:w-28">
                  {METRIC_META[key].label}
                </span>
                <div className="flex items-center gap-2">
                  {bWins ? <Check className="h-3.5 w-3.5 text-brand" aria-hidden="true" /> : <span className="w-3.5" />}
                  <div className="w-20 sm:w-28">
                    <ScoreBar score={bv} height="sm" />
                  </div>
                  <span className={cn('text-sm tabular-nums', bWins ? 'font-semibold text-ink' : 'text-ink-muted')}>
                    {bv}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </Panel>

      {/* AI recommendation */}
      <Card className="bg-accent-soft/60">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-surface text-accent shadow-sm">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-ink">AreaLens recommendation</p>
            <p className="mt-1 text-sm leading-6 text-ink-soft">
              {leader ? (
                <>
                  <span className="font-medium text-ink">{leader.name}</span> has the higher overall
                  score.{' '}
                </>
              ) : (
                <>These two areas score evenly overall. </>
              )}
              {aAdv.length > 0 && (
                <>
                  {a.name} is stronger on {aAdv.join(', ')}
                  {bAdv.length > 0 ? '; ' : '. '}
                </>
              )}
              {bAdv.length > 0 && (
                <>
                  {b.name} leads on {bAdv.join(', ')}.
                </>
              )}
              Pick the area whose strengths line up with your daily priorities.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
