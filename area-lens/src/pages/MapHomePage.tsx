import { useState } from 'react';
import { Layers } from 'lucide-react';
import { neighbourhoods } from '../data/neighbourhoods';
import { cn } from '../lib/format';
import { LiveMap } from '../components/map/LiveMap';
import { MapAreaCard } from '../components/map/MapAreaCard';
import { MAP_LAYERS, type MapLayer } from '../components/map/layers';

export function MapHomePage() {
  const [layer, setLayer] = useState<MapLayer>('overall');
  const [selectedId, setSelectedId] = useState<string>(neighbourhoods[0].id);
  const selected = neighbourhoods.find((n) => n.id === selectedId) ?? neighbourhoods[0];

  return (
    <div className="relative h-full w-full">
      <LiveMap
        neighbourhoods={neighbourhoods}
        activeLayer={layer}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />

      {/* Floating layer controls (top-left) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[1000] p-3 sm:p-4">
        <div className="pointer-events-auto flex max-w-full flex-wrap gap-2 overflow-x-auto no-scrollbar">
          <span className="inline-flex flex-none items-center gap-1.5 rounded-full bg-surface px-3 py-1.5 text-sm font-semibold text-ink shadow-card ring-1 ring-black/5">
            <Layers className="h-4 w-4 text-brand" aria-hidden="true" />
            Map Layers ({MAP_LAYERS.length})
          </span>
          {MAP_LAYERS.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => setLayer(l.id)}
              aria-pressed={layer === l.id}
              className={cn(
                'flex-none rounded-full px-3 py-1.5 text-sm font-medium shadow-card ring-1 ring-black/5 transition-colors',
                layer === l.id
                  ? 'bg-ink text-white'
                  : 'bg-surface text-ink-soft hover:text-ink',
              )}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      {/* Floating area card (bottom-centre) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1000] flex justify-center p-3 sm:p-5">
        <div className="pointer-events-auto animate-fade-up">
          <MapAreaCard neighbourhood={selected} />
        </div>
      </div>
    </div>
  );
}
