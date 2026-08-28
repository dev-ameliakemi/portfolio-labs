import type { Metric, MetricKey, Tone, Trend } from './types';
import { buildSeries, seededRandom } from '../lib/prng';

type LevelBand = { min: number; label: string };

type MetricMeta = {
  label: string;
  /** Lucide icon name, resolved in the UI. */
  icon: string;
  /** Score bands → human label (checked high → low). */
  levels: LevelBand[];
  /** Subject phrase used to generate the short AI prediction. */
  subject: string;
};

/** Display order across the app. */
export const METRIC_ORDER: MetricKey[] = [
  'safety',
  'electricity',
  'flood',
  'internet',
  'traffic',
  'transport',
  'water',
  'drainage',
  'noise',
  'walkability',
  'healthcare',
  'schools',
  'supermarkets',
  'markets',
  'parks',
  'future',
];

export const METRIC_META: Record<MetricKey, MetricMeta> = {
  safety: {
    label: 'Crime & Safety',
    icon: 'ShieldCheck',
    levels: [
      { min: 80, label: 'Very safe' },
      { min: 62, label: 'Safe' },
      { min: 45, label: 'Mixed' },
      { min: 0, label: 'Caution advised' },
    ],
    subject: 'Reported safety in this area',
  },
  electricity: {
    label: 'Electricity Reliability',
    icon: 'Zap',
    levels: [
      { min: 80, label: 'Reliable' },
      { min: 60, label: 'Fairly reliable' },
      { min: 40, label: 'Unreliable' },
      { min: 0, label: 'Poor' },
    ],
    subject: 'Grid supply reliability',
  },
  flood: {
    label: 'Flood Risk',
    icon: 'Waves',
    levels: [
      { min: 80, label: 'Low risk' },
      { min: 55, label: 'Moderate risk' },
      { min: 0, label: 'High risk' },
    ],
    subject: 'Flood exposure',
  },
  internet: {
    label: 'Internet Coverage',
    icon: 'Wifi',
    levels: [
      { min: 80, label: 'Excellent' },
      { min: 60, label: 'Good' },
      { min: 40, label: 'Patchy' },
      { min: 0, label: 'Poor' },
    ],
    subject: 'Broadband and mobile coverage',
  },
  traffic: {
    label: 'Traffic Conditions',
    icon: 'CarFront',
    levels: [
      { min: 80, label: 'Light' },
      { min: 60, label: 'Moderate' },
      { min: 0, label: 'Heavy' },
    ],
    subject: 'Peak-hour traffic',
  },
  transport: {
    label: 'Public Transport',
    icon: 'BusFront',
    levels: [
      { min: 80, label: 'Excellent' },
      { min: 60, label: 'Good' },
      { min: 40, label: 'Limited' },
      { min: 0, label: 'Poor' },
    ],
    subject: 'Access to BRT, buses and ride-hailing',
  },
  water: {
    label: 'Water Availability',
    icon: 'Droplets',
    levels: [
      { min: 80, label: 'Consistent' },
      { min: 60, label: 'Mostly available' },
      { min: 40, label: 'Intermittent' },
      { min: 0, label: 'Scarce' },
    ],
    subject: 'Water availability',
  },
  drainage: {
    label: 'Drainage Quality',
    icon: 'Waypoints',
    levels: [
      { min: 80, label: 'Good' },
      { min: 60, label: 'Adequate' },
      { min: 40, label: 'Weak' },
      { min: 0, label: 'Poor' },
    ],
    subject: 'Drainage infrastructure',
  },
  noise: {
    label: 'Noise Level',
    icon: 'Volume2',
    levels: [
      { min: 80, label: 'Quiet' },
      { min: 60, label: 'Moderate' },
      { min: 0, label: 'Busy' },
    ],
    subject: 'Ambient noise',
  },
  walkability: {
    label: 'Walkability',
    icon: 'Footprints',
    levels: [
      { min: 80, label: 'Very walkable' },
      { min: 60, label: 'Walkable' },
      { min: 40, label: 'Limited' },
      { min: 0, label: 'Car-dependent' },
    ],
    subject: 'Walkability',
  },
  healthcare: {
    label: 'Healthcare Access',
    icon: 'HeartPulse',
    levels: [
      { min: 80, label: 'Excellent' },
      { min: 60, label: 'Good' },
      { min: 40, label: 'Limited' },
      { min: 0, label: 'Sparse' },
    ],
    subject: 'Access to clinics and hospitals',
  },
  schools: {
    label: 'School Access',
    icon: 'GraduationCap',
    levels: [
      { min: 80, label: 'Excellent' },
      { min: 60, label: 'Good' },
      { min: 40, label: 'Limited' },
      { min: 0, label: 'Sparse' },
    ],
    subject: 'Access to quality schools',
  },
  supermarkets: {
    label: 'Supermarkets',
    icon: 'ShoppingCart',
    levels: [
      { min: 80, label: 'Plentiful' },
      { min: 60, label: 'Good' },
      { min: 40, label: 'Few' },
      { min: 0, label: 'Sparse' },
    ],
    subject: 'Supermarket coverage',
  },
  markets: {
    label: 'Markets',
    icon: 'Store',
    levels: [
      { min: 80, label: 'Plentiful' },
      { min: 60, label: 'Good' },
      { min: 40, label: 'Few' },
      { min: 0, label: 'Sparse' },
    ],
    subject: 'Local market access',
  },
  parks: {
    label: 'Parks & Recreation',
    icon: 'Trees',
    levels: [
      { min: 80, label: 'Plentiful' },
      { min: 60, label: 'Some' },
      { min: 40, label: 'Few' },
      { min: 0, label: 'Sparse' },
    ],
    subject: 'Green and recreation space',
  },
  future: {
    label: 'Future Infrastructure',
    icon: 'Building2',
    levels: [
      { min: 80, label: 'Strong pipeline' },
      { min: 60, label: 'Active' },
      { min: 40, label: 'Some plans' },
      { min: 0, label: 'Limited' },
    ],
    subject: 'Planned infrastructure investment',
  },
};

export function toneForScore(score: number): Tone {
  if (score >= 70) return 'safe';
  if (score >= 50) return 'moderate';
  return 'high';
}

export function levelFor(key: MetricKey, score: number): string {
  const band = METRIC_META[key].levels.find((b) => score >= b.min);
  return band?.label ?? METRIC_META[key].levels[METRIC_META[key].levels.length - 1].label;
}

function predictionFor(key: MetricKey, trend: Trend): string {
  const subject = METRIC_META[key].subject;
  if (trend === 'up') {
    return `${subject} has been improving and is projected to strengthen over the next two quarters.`;
  }
  if (trend === 'down') {
    return `${subject} has softened recently; our models expect continued pressure in the near term.`;
  }
  return `${subject} is stable, with no material change expected over the coming months.`;
}

/**
 * Expand compact per-area inputs into full Metric objects (level, tone,
 * history, prediction, confidence) — deterministically per area+metric.
 */
export function buildMetrics(
  areaId: string,
  scores: Record<MetricKey, number>,
  trends: Partial<Record<MetricKey, Trend>> = {},
): Metric[] {
  return METRIC_ORDER.map((key) => {
    const score = scores[key];
    const trend: Trend = trends[key] ?? 'flat';
    const rand = seededRandom(`${areaId}:${key}:conf`);
    const confidence = 72 + Math.round(rand() * 24); // 72–96
    return {
      key,
      label: METRIC_META[key].label,
      score,
      level: levelFor(key, score),
      tone: toneForScore(score),
      trend,
      history: buildSeries(`${areaId}:${key}`, score, trend),
      prediction: predictionFor(key, trend),
      confidence,
    };
  });
}
