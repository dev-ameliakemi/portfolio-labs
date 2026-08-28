import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ShieldAlert, Star, TrendingUp } from 'lucide-react';
import { getNeighbourhood, neighbourhoods } from '../data/neighbourhoods';
import { naira, rentRange, signedPct } from '../lib/format';
import { Card } from '../components/ui/Card';
import { Panel } from '../components/ui/Panel';
import { Tag } from '../components/ui/Badge';
import { ScoreRing } from '../components/ui/ScoreRing';
import { Sparkline } from '../components/ui/Sparkline';
import { LinkButton } from '../components/ui/Button';
import { SaveButton } from '../components/SaveButton';
import { MetricGrid } from '../components/metric/MetricGrid';
import { PredictionList } from '../components/neighbourhood/PredictionList';
import { CommutePanel } from '../components/neighbourhood/CommutePanel';
import { DailyLivingPanel } from '../components/neighbourhood/DailyLivingPanel';
import { NearbyEssentials } from '../components/neighbourhood/NearbyEssentials';
import { LiveMap } from '../components/map/LiveMap';
import { NotFoundPage } from './NotFoundPage';

export function AreaDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const n = id ? getNeighbourhood(id) : undefined;

  if (!n) return <NotFoundPage />;

  const sorted = [...n.metrics].sort((a, b) => b.score - a.score);
  const best = sorted[0];
  const watch = sorted[sorted.length - 1];

  // Synthetic 12-month rent index for the trend chart.
  const rentSeries = Array.from({ length: 12 }, (_, i) =>
    Math.round(80 * Math.pow(1 + n.rentTrendPct / 100, (i - 11) / 12 + 1)),
  );

  const similar = neighbourhoods
    .filter((x) => x.id !== n.id)
    .sort((a, b) => Math.abs(a.overallScore - n.overallScore) - Math.abs(b.overallScore - n.overallScore))
    .slice(0, 3);

  return (
    <div className="space-y-6">
      <Link
        to="/explore"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to map
      </Link>

      {/* Header */}
      <Card className="sm:p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <p className="text-sm font-medium text-ink-faint">
              {n.city}, {n.state}
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {n.name}
            </h1>
            <p className="mt-1.5 max-w-xl text-sm text-ink-soft">{n.summary}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {n.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          </div>
          <div className="flex flex-none items-center gap-4">
            <ScoreRing score={n.overallScore} size={88} stroke={7} caption="Overall" />
            <SaveButton id={n.id} name={n.name} variant="full" />
          </div>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-line pt-5 sm:grid-cols-4">
          <Stat label="Overall score" value={`${n.overallScore}/100`} />
          <Stat label="Happiness" value={`${n.happiness}/100`} />
          <Stat label="Rent / year" value={rentRange(n.rent.min, n.rent.max)} />
          <Stat label="Rent trend" value={`${signedPct(n.rentTrendPct)} YoY`} />
        </dl>
      </Card>

      {/* Best / watch */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="flex items-center gap-3">
          <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-safeTint text-risk-safe">
            <Star className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-medium text-ink-faint">Biggest strength</p>
            <p className="text-sm font-semibold text-ink">
              {best.level} — {best.label}
            </p>
          </div>
        </Card>
        <Card className="flex items-center gap-3">
          <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-dangerTint text-risk-high">
            <ShieldAlert className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-medium text-ink-faint">Watch out for</p>
            <p className="text-sm font-semibold text-ink">
              {watch.level} — {watch.label}
            </p>
          </div>
        </Card>
      </div>

      <Panel title="Neighbourhood intelligence" description="Live indicators, trends and AI predictions">
        <MetricGrid metrics={n.metrics} />
      </Panel>

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="AI future predictions" description="What our models expect next">
          <PredictionList predictions={n.predictions} />
        </Panel>
        <Panel title="Commute analysis" description="Predicted travel times by mode">
          <CommutePanel neighbourhood={n} />
        </Panel>
      </div>

      <Panel title="Daily living score" description="Quality of life across everyday dimensions">
        <DailyLivingPanel neighbourhood={n} />
      </Panel>

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Nearby essentials" description="What's around this neighbourhood">
          <NearbyEssentials essentials={n.essentials} />
        </Panel>

        <div className="space-y-4">
          <Panel title="Rental trend" description="Typical 2-bedroom, annual">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-2xl font-semibold text-ink">{naira(n.rent.min)}</p>
                <p className="text-sm text-ink-muted">to {naira(n.rent.max)} / year</p>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-risk-moderate">
                <TrendingUp className="h-4 w-4" aria-hidden="true" />
                {signedPct(n.rentTrendPct)} YoY
              </span>
            </div>
            <Sparkline data={rentSeries} width={320} height={56} color="#2563EB" className="mt-4 w-full" />
          </Panel>

          <Panel title="Location" description="Where this neighbourhood sits">
            <div className="h-64 overflow-hidden rounded-xl border border-line">
              <LiveMap
                neighbourhoods={neighbourhoods}
                activeLayer="overall"
                selectedId={n.id}
                onSelect={(nid) => navigate(`/area/${nid}`)}
              />
            </div>
          </Panel>
        </div>
      </div>

      {/* Related */}
      <Panel
        title="Compare with similar areas"
        action={
          <LinkButton to={`/compare?a=${n.id}`} variant="secondary" size="sm">
            Compare
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </LinkButton>
        }
      >
        <ul className="divide-y divide-line">
          {similar.map((s) => (
            <li key={s.id}>
              <Link
                to={`/area/${s.id}`}
                className="group flex items-center gap-3 py-3"
              >
                <ScoreRing score={s.overallScore} size={40} stroke={4} />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-ink">{s.name}</span>
                  <span className="block truncate text-xs text-ink-faint">{s.tagline}</span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-ink-faint transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-medium text-ink-faint">{label}</dt>
      <dd className="mt-0.5 text-sm font-semibold text-ink">{value}</dd>
    </div>
  );
}
