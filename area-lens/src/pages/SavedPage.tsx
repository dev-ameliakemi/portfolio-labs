import { Bookmark } from 'lucide-react';
import { neighbourhoods } from '../data/neighbourhoods';
import { alerts } from '../data/alerts';
import type { Neighbourhood } from '../data/types';
import { useSavedAreas } from '../state/SavedAreasContext';
import { PageHeader } from '../components/PageHeader';
import { Panel } from '../components/ui/Panel';
import { LinkButton } from '../components/ui/Button';
import { NeighbourhoodCard } from '../components/NeighbourhoodCard';
import { AlertList } from '../components/AlertList';

export function SavedPage() {
  const { saved } = useSavedAreas();

  const savedAreas = saved
    .map((id) => neighbourhoods.find((n) => n.id === id))
    .filter((n): n is Neighbourhood => Boolean(n));
  const savedAlerts = alerts.filter((a) => saved.includes(a.areaId));

  if (savedAreas.length === 0) {
    return (
      <div>
        <PageHeader title="Saved areas" subtitle="Track neighbourhoods and get alerts as things change." />
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line-strong bg-surface px-6 py-16 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-sunken text-ink-faint">
            <Bookmark className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-lg font-semibold text-ink">Nothing saved yet</h2>
          <p className="mt-1 max-w-sm text-sm text-ink-muted">
            Save neighbourhoods you're considering to compare them and get alerts about flooding,
            power, rent and new infrastructure.
          </p>
          <LinkButton to="/explore" className="mt-6">
            Explore neighbourhoods
          </LinkButton>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Saved areas"
        subtitle={`Tracking ${savedAreas.length} ${savedAreas.length === 1 ? 'area' : 'areas'}.`}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {savedAreas.map((n) => (
          <NeighbourhoodCard key={n.id} neighbourhood={n} />
        ))}
      </div>

      <Panel title="Alerts for your areas" description="Recent AI-detected changes">
        <AlertList alerts={savedAlerts} />
      </Panel>
    </div>
  );
}
