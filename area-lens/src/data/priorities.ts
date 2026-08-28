import type { MetricKey, Neighbourhood } from './types';
import { neighbourhoods } from './neighbourhoods';

export type Priority = {
  id: string;
  label: string;
  icon: string;
  /** Metrics that satisfy this priority (averaged). */
  metricKeys: MetricKey[];
  /** Special handling for price. */
  special?: 'affordable';
};

export const PRIORITIES: Priority[] = [
  { id: 'electricity', label: 'Reliable electricity', icon: 'Zap', metricKeys: ['electricity'] },
  { id: 'quiet', label: 'Quiet area', icon: 'Volume2', metricKeys: ['noise'] },
  { id: 'family', label: 'Family friendly', icon: 'Users', metricKeys: ['schools', 'safety', 'parks'] },
  { id: 'walkable', label: 'Walkable', icon: 'Footprints', metricKeys: ['walkability'] },
  { id: 'affordable', label: 'Affordable', icon: 'Wallet', metricKeys: [], special: 'affordable' },
  { id: 'internet', label: 'Strong internet', icon: 'Wifi', metricKeys: ['internet'] },
  { id: 'transport', label: 'Public transport', icon: 'BusFront', metricKeys: ['transport', 'traffic'] },
  { id: 'schools', label: 'Schools nearby', icon: 'GraduationCap', metricKeys: ['schools'] },
  { id: 'healthcare', label: 'Healthcare', icon: 'HeartPulse', metricKeys: ['healthcare'] },
  { id: 'flood', label: 'Low flood risk', icon: 'Waves', metricKeys: ['flood', 'drainage'] },
  { id: 'safe', label: 'Very safe', icon: 'ShieldCheck', metricKeys: ['safety'] },
];

const maxRent = Math.max(...neighbourhoods.map((n) => n.rent.min));
const minRent = Math.min(...neighbourhoods.map((n) => n.rent.min));

function priorityScore(n: Neighbourhood, priority: Priority): number {
  if (priority.special === 'affordable') {
    // Cheaper (lower min rent) scores higher.
    const t = (n.rent.min - minRent) / Math.max(1, maxRent - minRent);
    return Math.round((1 - t) * 100);
  }
  const scores = priority.metricKeys.map(
    (k) => n.metrics.find((m) => m.key === k)?.score ?? 0,
  );
  return Math.round(scores.reduce((a, b) => a + b, 0) / Math.max(1, scores.length));
}

export type Match = {
  neighbourhood: Neighbourhood;
  compatibility: number;
  /** Best-matching priority labels for this area. */
  highlights: string[];
};

/** Rank neighbourhoods by how well they satisfy the selected priorities. */
export function rankByPriorities(selectedIds: string[]): Match[] {
  const selected = PRIORITIES.filter((p) => selectedIds.includes(p.id));
  if (selected.length === 0) {
    return neighbourhoods
      .map((n) => ({ neighbourhood: n, compatibility: n.overallScore, highlights: [] }))
      .sort((a, b) => b.compatibility - a.compatibility);
  }

  return neighbourhoods
    .map((n) => {
      const perPriority = selected.map((p) => ({ label: p.label, score: priorityScore(n, p) }));
      const compatibility = Math.round(
        perPriority.reduce((a, b) => a + b.score, 0) / perPriority.length,
      );
      const highlights = perPriority
        .filter((p) => p.score >= 75)
        .sort((a, b) => b.score - a.score)
        .slice(0, 3)
        .map((p) => p.label);
      return { neighbourhood: n, compatibility, highlights };
    })
    .sort((a, b) => b.compatibility - a.compatibility);
}
