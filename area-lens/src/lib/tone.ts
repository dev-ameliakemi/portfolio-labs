import type { Tone } from '../data/types';

export type ToneClasses = {
  text: string;
  bg: string;
  bar: string;
  dot: string;
  border: string;
  stroke: string;
};

const MAP: Record<Tone, ToneClasses> = {
  safe: {
    text: 'text-risk-safe',
    bg: 'bg-safeTint',
    bar: 'bg-risk-safe',
    dot: 'bg-risk-safe',
    border: 'border-risk-safe/25',
    stroke: 'stroke-risk-safe',
  },
  moderate: {
    text: 'text-risk-moderate',
    bg: 'bg-warnTint',
    bar: 'bg-risk-moderate',
    dot: 'bg-risk-moderate',
    border: 'border-risk-moderate/25',
    stroke: 'stroke-risk-moderate',
  },
  high: {
    text: 'text-risk-high',
    bg: 'bg-dangerTint',
    bar: 'bg-risk-high',
    dot: 'bg-risk-high',
    border: 'border-risk-high/25',
    stroke: 'stroke-risk-high',
  },
};

export function toneClasses(tone: Tone): ToneClasses {
  return MAP[tone];
}

/** Raw hex, for inline SVG fills where classes can't reach. */
export const TONE_HEX: Record<Tone, string> = {
  safe: '#0E9F6E',
  moderate: '#D97706',
  high: '#E11900',
};

export function toneForScore(score: number): Tone {
  if (score >= 70) return 'safe';
  if (score >= 50) return 'moderate';
  return 'high';
}

export function scoreLabel(score: number): string {
  if (score >= 85) return 'Excellent';
  if (score >= 70) return 'Very good';
  if (score >= 55) return 'Good';
  if (score >= 40) return 'Fair';
  return 'Needs work';
}
