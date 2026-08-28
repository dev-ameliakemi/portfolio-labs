/**
 * Tiny deterministic PRNG so generated data (history series, confidence, etc.)
 * is stable across renders and reloads — no Math.random() surprises.
 */
export function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Deterministic RNG seeded by any string key. */
export function seededRandom(key: string): () => number {
  return mulberry32(hashString(key));
}

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

/**
 * Build a 12-point history series that lands on `end`, wandering by up to
 * `spread`, biased toward `trend`. Deterministic for a given seed key.
 */
export function buildSeries(
  key: string,
  end: number,
  trend: 'up' | 'down' | 'flat',
  spread = 8,
  points = 12,
): number[] {
  const rand = seededRandom(key);
  const drift = trend === 'up' ? -spread : trend === 'down' ? spread : 0;
  const start = clamp(end + drift + (rand() - 0.5) * spread, 4, 99);
  const series: number[] = [];
  for (let i = 0; i < points; i++) {
    const t = i / (points - 1);
    const base = start + (end - start) * t;
    const jitter = (rand() - 0.5) * spread * (1 - t * 0.5);
    series.push(Math.round(clamp(base + jitter, 3, 100)));
  }
  series[points - 1] = end;
  return series;
}
