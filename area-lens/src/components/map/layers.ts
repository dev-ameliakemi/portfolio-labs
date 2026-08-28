import type { MetricKey } from '../../data/types';

export type MapLayer = MetricKey | 'overall';

export const MAP_LAYERS: { id: MapLayer; label: string }[] = [
  { id: 'overall', label: 'Overall' },
  { id: 'safety', label: 'Safety' },
  { id: 'flood', label: 'Flood Risk' },
  { id: 'electricity', label: 'Electricity' },
  { id: 'traffic', label: 'Traffic' },
  { id: 'transport', label: 'Transport' },
  { id: 'internet', label: 'Fiber Internet' },
  { id: 'noise', label: 'Noise Level' },
  { id: 'water', label: 'Water' },
];
