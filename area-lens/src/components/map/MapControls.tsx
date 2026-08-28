import { Chip } from '../ui/Chip';
import { cn } from '../../lib/format';
import type { MapLayer } from './NeighbourhoodMap';

export const MAP_LAYERS: { id: MapLayer; label: string }[] = [
  { id: 'overall', label: 'Overall' },
  { id: 'safety', label: 'Safety' },
  { id: 'flood', label: 'Flood risk' },
  { id: 'electricity', label: 'Electricity' },
  { id: 'traffic', label: 'Traffic' },
  { id: 'transport', label: 'Transport' },
  { id: 'internet', label: 'Internet' },
  { id: 'noise', label: 'Noise' },
  { id: 'water', label: 'Water' },
];

export function LayerToggles({
  active,
  onChange,
  className,
}: {
  active: MapLayer;
  onChange: (layer: MapLayer) => void;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-wrap gap-2', className)} role="group" aria-label="Map layers">
      {MAP_LAYERS.map((layer) => (
        <Chip key={layer.id} active={active === layer.id} onClick={() => onChange(layer.id)}>
          {layer.label}
        </Chip>
      ))}
    </div>
  );
}

export function MapLegend({ className }: { className?: string }) {
  const items = [
    { color: '#0E9F6E', label: 'Strong' },
    { color: '#D97706', label: 'Moderate' },
    { color: '#E11900', label: 'Weak' },
  ];
  return (
    <div className={cn('flex items-center gap-4', className)}>
      {items.map((item) => (
        <span key={item.label} className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: item.color }} />
          {item.label}
        </span>
      ))}
    </div>
  );
}
