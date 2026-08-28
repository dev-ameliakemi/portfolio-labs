export type MetricKey =
  | 'flood'
  | 'electricity'
  | 'water'
  | 'drainage'
  | 'internet'
  | 'noise'
  | 'walkability'
  | 'traffic'
  | 'safety'
  | 'healthcare'
  | 'schools'
  | 'transport'
  | 'supermarkets'
  | 'markets'
  | 'parks'
  | 'future';

/** Semantic tone derived from a 0–100 score (higher is always better). */
export type Tone = 'safe' | 'moderate' | 'high';

export type Trend = 'up' | 'down' | 'flat';

export type Metric = {
  key: MetricKey;
  label: string;
  /** 0–100, higher is always better (e.g. a high flood score = low flood risk). */
  score: number;
  /** Human label for this score, e.g. "Reliable", "Low", "Heavy". */
  level: string;
  tone: Tone;
  trend: Trend;
  /** 12-point recent history (0–100), oldest → newest. */
  history: number[];
  /** Short forward-looking AI prediction. */
  prediction: string;
  /** AI confidence in the reading, 0–100. */
  confidence: number;
};

export type EssentialType =
  | 'school'
  | 'hospital'
  | 'market'
  | 'supermarket'
  | 'transport'
  | 'park'
  | 'mall';

export type Essential = {
  type: EssentialType;
  name: string;
  distanceKm: number;
};

export type DailyLivingKey =
  | 'convenience'
  | 'accessibility'
  | 'safety'
  | 'connectivity'
  | 'family'
  | 'nightlife'
  | 'health'
  | 'environment';

export type DailyLiving = { key: DailyLivingKey; label: string; score: number };

export type Prediction = {
  title: string;
  body: string;
  tone: Tone;
  horizon: string;
};

export type CommuteMode = 'drive' | 'brt' | 'walk' | 'cycle' | 'ride';

export type Neighbourhood = {
  id: string;
  name: string;
  city: string;
  state: string;
  tagline: string;
  summary: string;
  overallScore: number;
  happiness: number;
  /** Monthly rent range in Naira for a typical 2-bedroom. */
  rent: { min: number; max: number };
  /** Year-on-year rental change, %. */
  rentTrendPct: number;
  /** Position on the stylized map, 0–100 in both axes. */
  coord: { x: number; y: number };
  /** Real-world position for the interactive map, [latitude, longitude]. */
  latlng: [number, number];
  metrics: Metric[];
  dailyLiving: DailyLiving[];
  essentials: Essential[];
  predictions: Prediction[];
  tags: string[];
};

export type Alert = {
  id: string;
  areaId: string;
  areaName: string;
  title: string;
  detail: string;
  tone: Tone;
  time: string;
};
