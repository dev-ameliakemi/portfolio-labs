import { useState } from 'react';
import { neighbourhoods } from '../data/neighbourhoods';
import { PageHeader } from '../components/PageHeader';
import { Card } from '../components/ui/Card';
import { LinkButton } from '../components/ui/Button';
import { ScoreRing } from '../components/ui/ScoreRing';
import { NeighbourhoodCard } from '../components/NeighbourhoodCard';
import { NeighbourhoodMap, type MapLayer } from '../components/map/NeighbourhoodMap';
import { LayerToggles, MapLegend, MAP_LAYERS } from '../components/map/MapControls';

export function ExplorePage() {
  const [layer, setLayer] = useState<MapLayer>('overall');
  const [selectedId, setSelectedId] = useState<string>(neighbourhoods[0].id);
  const selected = neighbourhoods.find((n) => n.id === selectedId) ?? neighbourhoods[0];
  const layerLabel = MAP_LAYERS.find((l) => l.id === layer)?.label ?? 'Overall';

  return (
    <div className="space-y-6">
      <PageHeader
        title="Explore the map"
        subtitle="Toggle a layer to see how neighbourhoods compare across the city."
      />

      <Card padded={false} className="overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-4">
          <LayerToggles active={layer} onChange={setLayer} />
          <MapLegend className="hidden sm:flex" />
        </div>

        <div className="grid gap-0 lg:grid-cols-[1.6fr_1fr]">
          <div className="p-4">
            <NeighbourhoodMap
              neighbourhoods={neighbourhoods}
              activeLayer={layer}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
            <p className="mt-2 text-center text-xs text-ink-faint">
              Showing <span className="font-medium text-ink-muted">{layerLabel}</span> · stylised
              map for illustration
            </p>
          </div>

          {/* Selected area preview */}
          <div className="border-t border-line p-4 lg:border-l lg:border-t-0">
            <div className="flex items-center gap-3">
              <ScoreRing score={selected.overallScore} size={56} caption="Score" />
              <div className="min-w-0">
                <p className="text-xs text-ink-faint">
                  {selected.city}, {selected.state}
                </p>
                <p className="truncate text-lg font-semibold text-ink">{selected.name}</p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-6 text-ink-soft">{selected.summary}</p>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {selected.metrics.slice(0, 3).map((m) => (
                <div key={m.key} className="rounded-lg bg-surface-muted p-2 text-center">
                  <p className="text-sm font-semibold tabular-nums text-ink">{m.score}</p>
                  <p className="truncate text-[0.65rem] text-ink-faint">{m.label}</p>
                </div>
              ))}
            </div>
            <LinkButton to={`/area/${selected.id}`} className="mt-4 w-full">
              View full report
            </LinkButton>
          </div>
        </div>
      </Card>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-ink">All neighbourhoods</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {neighbourhoods.map((n) => (
            <NeighbourhoodCard key={n.id} neighbourhood={n} />
          ))}
        </div>
      </section>
    </div>
  );
}
