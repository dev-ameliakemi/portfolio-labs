import { Link } from 'react-router-dom';
import { ArrowRight, BellRing, Gauge, Sparkles, TrendingUp, Wallet } from 'lucide-react';
import { neighbourhoods } from '../data/neighbourhoods';
import { alerts } from '../data/alerts';
import { naira } from '../lib/format';
import { LinkButton } from '../components/ui/Button';
import { Panel } from '../components/ui/Panel';
import { StatTile } from '../components/StatTile';
import { NeighbourhoodCard } from '../components/NeighbourhoodCard';
import { AlertList } from '../components/AlertList';

export function HomePage() {
  const top = neighbourhoods.slice(0, 3);
  const avgScore = Math.round(
    neighbourhoods.reduce((a, n) => a + n.overallScore, 0) / neighbourhoods.length,
  );
  const bestValue = [...neighbourhoods]
    .filter((n) => n.overallScore >= 70)
    .sort((a, b) => a.rent.min - b.rent.min)[0];
  const fastestImproving = [...neighbourhoods].sort(
    (a, b) =>
      (b.metrics.find((m) => m.key === 'future')?.score ?? 0) -
      (a.metrics.find((m) => m.key === 'future')?.score ?? 0),
  )[0];

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-brand-tint via-surface to-accent-soft p-6 sm:p-9">
        <p className="text-sm font-medium text-brand">AreaLens</p>
        <h1 className="mt-2 max-w-2xl text-3xl font-semibold tracking-tight text-ink text-balance sm:text-4xl">
          Know the neighbourhood before you move.
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-6 text-ink-soft sm:text-base">
          Evaluate an entire area — safety, power, flooding, commute, schools and more —
          before you sign a lease. Intelligence for one of life's biggest decisions.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <LinkButton to="/recommendations">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Find my match
          </LinkButton>
          <LinkButton to="/explore" variant="secondary">
            Explore the map
          </LinkButton>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatTile label="Areas analysed" value={String(neighbourhoods.length)} icon={Gauge} />
        <StatTile label="Avg. area score" value={`${avgScore}`} sub="across Lagos" icon={TrendingUp} tone="safe" />
        <StatTile label="Live alerts" value={String(alerts.length)} sub="this week" icon={BellRing} tone="moderate" />
        <StatTile
          label="Best value pick"
          value={bestValue?.name ?? '—'}
          sub={bestValue ? `from ${naira(bestValue.rent.min)}/yr` : undefined}
          icon={Wallet}
        />
      </section>

      {/* Top neighbourhoods */}
      <section>
        <div className="mb-4 flex items-end justify-between">
          <div>
            <h2 className="text-lg font-semibold text-ink">Top-rated neighbourhoods</h2>
            <p className="text-sm text-ink-muted">Ranked by AreaLens overall score.</p>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:text-brand-dark"
          >
            View all
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {top.map((n) => (
            <NeighbourhoodCard key={n.id} neighbourhood={n} />
          ))}
        </div>
      </section>

      {/* Alerts + improving */}
      <section className="grid gap-4 lg:grid-cols-3">
        <Panel title="Live alerts" description="AI-detected changes across areas" className="lg:col-span-2">
          <AlertList alerts={alerts} />
        </Panel>

        <Panel title="Fastest improving" description="Strongest infrastructure momentum">
          {fastestImproving ? (
            <div className="space-y-4">
              <NeighbourhoodCard neighbourhood={fastestImproving} />
              <p className="text-xs leading-5 text-ink-muted">
                Emerging areas can offer value and upside — with infrastructure still catching up.
              </p>
            </div>
          ) : null}
        </Panel>
      </section>
    </div>
  );
}
