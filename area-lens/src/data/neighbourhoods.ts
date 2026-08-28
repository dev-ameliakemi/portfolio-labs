import type {
  DailyLiving,
  Essential,
  MetricKey,
  Neighbourhood,
  Prediction,
  Trend,
} from './types';
import { buildMetrics } from './metrics';

type RawArea = {
  id: string;
  name: string;
  city: string;
  state: string;
  tagline: string;
  summary: string;
  tags: string[];
  rent: { min: number; max: number };
  rentTrendPct: number;
  coord: { x: number; y: number };
  nightlife: number;
  scores: Record<MetricKey, number>;
  trends?: Partial<Record<MetricKey, Trend>>;
  essentials: Essential[];
  predictions: Prediction[];
};

const RAW: RawArea[] = [
  {
    id: 'ikoyi',
    name: 'Ikoyi',
    city: 'Lagos',
    state: 'Lagos',
    tagline: 'Lagos at its most composed.',
    summary:
      'A leafy, low-density enclave with the most reliable services in the city. Quiet streets, strong security and premium amenities — at a premium price.',
    tags: ['upscale', 'quiet', 'family friendly', 'walkable'],
    rent: { min: 5_000_000, max: 12_000_000 },
    rentTrendPct: 6.4,
    coord: { x: 63, y: 60 },
    nightlife: 58,
    scores: {
      safety: 92, electricity: 88, flood: 78, internet: 90, traffic: 62,
      transport: 74, water: 86, drainage: 80, noise: 84, walkability: 80,
      healthcare: 90, schools: 88, supermarkets: 86, markets: 52, parks: 74, future: 78,
    },
    trends: { electricity: 'up', internet: 'up', flood: 'down', future: 'up' },
    essentials: [
      { type: 'hospital', name: 'Reddington Hospital', distanceKm: 1.2 },
      { type: 'school', name: 'Corona School, Ikoyi', distanceKm: 0.9 },
      { type: 'supermarket', name: 'Goodies Supermarket', distanceKm: 0.6 },
      { type: 'mall', name: 'The Palms (Lekki)', distanceKm: 6.4 },
      { type: 'transport', name: 'Obalende BRT Terminal', distanceKm: 2.1 },
      { type: 'park', name: 'Ikoyi Park & Gardens', distanceKm: 1.5 },
    ],
    predictions: [
      {
        title: 'Rents keep climbing',
        body: 'Limited new supply and steady demand are expected to push 2-bed rents up another 5–8% over the next year.',
        tone: 'moderate',
        horizon: 'Next 12 months',
      },
      {
        title: 'Power stays strong',
        body: 'Continued investment on the Ikoyi feeder is likely to keep supply among the most reliable in Lagos.',
        tone: 'safe',
        horizon: 'This year',
      },
    ],
  },
  {
    id: 'lekki-phase-1',
    name: 'Lekki Phase 1',
    city: 'Lagos',
    state: 'Lagos',
    tagline: 'Modern living by the water — mind the rain.',
    summary:
      'A fast-growing, aspirational district full of new builds, restaurants and offices. Excellent lifestyle, but flooding and traffic on the Lekki–Epe axis are real trade-offs.',
    tags: ['upscale', 'nightlife', 'new builds', 'coastal'],
    rent: { min: 3_500_000, max: 6_500_000 },
    rentTrendPct: 8.1,
    coord: { x: 78, y: 66 },
    nightlife: 86,
    scores: {
      safety: 80, electricity: 74, flood: 46, internet: 86, traffic: 44,
      transport: 66, water: 62, drainage: 48, noise: 62, walkability: 66,
      healthcare: 80, schools: 78, supermarkets: 88, markets: 50, parks: 64, future: 88,
    },
    trends: { flood: 'down', traffic: 'down', future: 'up', supermarkets: 'up' },
    essentials: [
      { type: 'hospital', name: 'Lagoon Hospital, Lekki', distanceKm: 1.8 },
      { type: 'school', name: 'Greensprings School', distanceKm: 2.4 },
      { type: 'supermarket', name: 'Shoprite, The Palms', distanceKm: 2.0 },
      { type: 'mall', name: 'The Palms Shopping Mall', distanceKm: 2.0 },
      { type: 'transport', name: 'Lekki Phase 1 Bus Stop', distanceKm: 0.5 },
      { type: 'market', name: 'Oniru Market', distanceKm: 3.1 },
    ],
    predictions: [
      {
        title: 'Moderate flooding likely',
        body: 'Drainage congestion means parts of Lekki Phase 1 are expected to see moderate flooding during the next rainy season.',
        tone: 'high',
        horizon: 'Next rainy season',
      },
      {
        title: 'Commute set to ease',
        body: 'Ongoing road works and the Blue Line extension should gradually reduce peak-hour travel times.',
        tone: 'safe',
        horizon: '12–18 months',
      },
    ],
  },
  {
    id: 'yaba',
    name: 'Yaba',
    city: 'Lagos',
    state: 'Lagos',
    tagline: "Lagos' tech and student heartbeat.",
    summary:
      'Dense, energetic and superbly connected — rail, BRT and fibre all converge here. Ideal for young professionals and remote workers who want to be in the middle of everything.',
    tags: ['tech hub', 'walkable', 'connected', 'students'],
    rent: { min: 1_200_000, max: 2_600_000 },
    rentTrendPct: 7.2,
    coord: { x: 45, y: 47 },
    nightlife: 78,
    scores: {
      safety: 74, electricity: 66, flood: 60, internet: 92, traffic: 58,
      transport: 90, water: 70, drainage: 62, noise: 52, walkability: 84,
      healthcare: 82, schools: 80, supermarkets: 72, markets: 88, parks: 58, future: 82,
    },
    trends: { internet: 'up', transport: 'up', electricity: 'up', future: 'up' },
    essentials: [
      { type: 'hospital', name: 'Lagos University Teaching Hospital (LUTH)', distanceKm: 1.1 },
      { type: 'school', name: 'Yaba College of Technology', distanceKm: 0.8 },
      { type: 'market', name: 'Tejuosho Market', distanceKm: 0.7 },
      { type: 'transport', name: 'Yaba Rail Station', distanceKm: 0.6 },
      { type: 'supermarket', name: 'Shoprite, Jibowu', distanceKm: 1.4 },
      { type: 'transport', name: 'Yaba BRT Bus Stop', distanceKm: 0.4 },
    ],
    predictions: [
      {
        title: 'Connectivity keeps improving',
        body: 'Continued fibre roll-out and the Red Line rail service are expected to strengthen an already excellent commute.',
        tone: 'safe',
        horizon: 'This year',
      },
      {
        title: 'Density is rising',
        body: 'New mixed-use developments will add residents and demand — expect gradual upward pressure on rents.',
        tone: 'moderate',
        horizon: 'Next 12–24 months',
      },
    ],
  },
  {
    id: 'ikeja-gra',
    name: 'Ikeja GRA',
    city: 'Lagos',
    state: 'Lagos',
    tagline: 'Mainland calm with city-grade services.',
    summary:
      'A well-planned, tree-lined reserve with some of the most reliable power on the mainland and quick access to the airport and business districts.',
    tags: ['upscale', 'quiet', 'reliable power', 'central'],
    rent: { min: 3_000_000, max: 5_500_000 },
    rentTrendPct: 5.2,
    coord: { x: 34, y: 27 },
    nightlife: 66,
    scores: {
      safety: 88, electricity: 86, flood: 76, internet: 88, traffic: 60,
      transport: 84, water: 80, drainage: 78, noise: 78, walkability: 74,
      healthcare: 86, schools: 84, supermarkets: 84, markets: 70, parks: 66, future: 76,
    },
    trends: { electricity: 'up', internet: 'up' },
    essentials: [
      { type: 'hospital', name: 'Reddington Multi-Specialist, Ikeja', distanceKm: 1.6 },
      { type: 'school', name: 'Vivian Fowler Memorial College', distanceKm: 1.3 },
      { type: 'mall', name: 'Ikeja City Mall', distanceKm: 2.2 },
      { type: 'transport', name: 'Ikeja Along BRT', distanceKm: 1.9 },
      { type: 'market', name: 'Computer Village', distanceKm: 2.8 },
      { type: 'supermarket', name: 'SPAR, Ikeja', distanceKm: 1.1 },
    ],
    predictions: [
      {
        title: 'Stable and dependable',
        body: 'Services and safety are expected to remain strong, keeping Ikeja GRA a reliable long-term choice.',
        tone: 'safe',
        horizon: 'Ongoing',
      },
    ],
  },
  {
    id: 'maryland',
    name: 'Maryland',
    city: 'Lagos',
    state: 'Lagos',
    tagline: 'The mainland’s well-connected middle ground.',
    summary:
      'Central, practical and well-served by malls, schools and transport. A dependable pick for families and commuters who want balance over flash.',
    tags: ['central', 'family friendly', 'value', 'connected'],
    rent: { min: 1_800_000, max: 3_400_000 },
    rentTrendPct: 6.0,
    coord: { x: 52, y: 37 },
    nightlife: 64,
    scores: {
      safety: 82, electricity: 74, flood: 72, internet: 84, traffic: 56,
      transport: 82, water: 76, drainage: 70, noise: 60, walkability: 76,
      healthcare: 80, schools: 82, supermarkets: 82, markets: 66, parks: 58, future: 74,
    },
    trends: { transport: 'up', internet: 'up', future: 'up' },
    essentials: [
      { type: 'mall', name: 'Maryland Mall', distanceKm: 0.5 },
      { type: 'hospital', name: 'Gbagada General Hospital', distanceKm: 2.6 },
      { type: 'school', name: 'St. Saviour’s School, Ikoyi (branch)', distanceKm: 3.4 },
      { type: 'transport', name: 'Maryland BRT Bus Stop', distanceKm: 0.6 },
      { type: 'supermarket', name: 'Shoprite, Maryland Mall', distanceKm: 0.5 },
      { type: 'market', name: 'Onigbongbo Market', distanceKm: 1.4 },
    ],
    predictions: [
      {
        title: 'Transit upgrades ahead',
        body: 'Planned corridor improvements are expected to shorten commutes toward Ikeja and the island.',
        tone: 'safe',
        horizon: '12–18 months',
      },
    ],
  },
  {
    id: 'surulere',
    name: 'Surulere',
    city: 'Lagos',
    state: 'Lagos',
    tagline: 'Classic Lagos energy and everyday value.',
    summary:
      'A lively, established mainland neighbourhood with deep culture, markets and sport. Great value and walkability — with the buzz (and traffic) to match.',
    tags: ['lively', 'value', 'walkable', 'culture'],
    rent: { min: 1_300_000, max: 2_800_000 },
    rentTrendPct: 5.6,
    coord: { x: 41, y: 55 },
    nightlife: 80,
    scores: {
      safety: 72, electricity: 64, flood: 58, internet: 82, traffic: 48,
      transport: 80, water: 72, drainage: 60, noise: 48, walkability: 82,
      healthcare: 78, schools: 78, supermarkets: 74, markets: 86, parks: 60, future: 68,
    },
    trends: { internet: 'up', flood: 'flat' },
    essentials: [
      { type: 'hospital', name: 'LASUTH, Ikeja', distanceKm: 5.2 },
      { type: 'school', name: 'Command Secondary School', distanceKm: 1.7 },
      { type: 'market', name: 'Aguda Market', distanceKm: 0.9 },
      { type: 'park', name: 'National Stadium Complex', distanceKm: 1.3 },
      { type: 'supermarket', name: 'Ebeano Supermarket', distanceKm: 1.1 },
      { type: 'transport', name: 'Ojuelegba BRT', distanceKm: 1.0 },
    ],
    predictions: [
      {
        title: 'Traffic remains a factor',
        body: 'Without major road interventions, peak-hour congestion around Ojuelegba is expected to persist.',
        tone: 'moderate',
        horizon: 'Ongoing',
      },
    ],
  },
  {
    id: 'gbagada',
    name: 'Gbagada',
    city: 'Lagos',
    state: 'Lagos',
    tagline: 'Quiet residential value near the bridges.',
    summary:
      'A calmer residential pocket with quick links to the island via the Third Mainland Bridge. Increasingly popular with young families seeking space and value.',
    tags: ['residential', 'value', 'family friendly', 'connected'],
    rent: { min: 1_600_000, max: 3_000_000 },
    rentTrendPct: 6.8,
    coord: { x: 57, y: 45 },
    nightlife: 56,
    scores: {
      safety: 78, electricity: 68, flood: 62, internet: 82, traffic: 56,
      transport: 78, water: 74, drainage: 64, noise: 66, walkability: 70,
      healthcare: 80, schools: 78, supermarkets: 70, markets: 68, parks: 60, future: 76,
    },
    trends: { internet: 'up', future: 'up', flood: 'down' },
    essentials: [
      { type: 'hospital', name: 'Gbagada General Hospital', distanceKm: 0.9 },
      { type: 'school', name: 'Caleb British International School', distanceKm: 2.1 },
      { type: 'supermarket', name: 'Prince Ebeano, Gbagada', distanceKm: 1.0 },
      { type: 'transport', name: 'Third Mainland Bridge access', distanceKm: 1.6 },
      { type: 'market', name: 'Gbagada Market', distanceKm: 1.2 },
      { type: 'park', name: 'Gbagada Waterfront (planned)', distanceKm: 2.0 },
    ],
    predictions: [
      {
        title: 'Rising demand',
        body: 'Value-seeking families relocating from the island are expected to lift both occupancy and rents.',
        tone: 'moderate',
        horizon: 'Next 12 months',
      },
    ],
  },
  {
    id: 'magodo',
    name: 'Magodo',
    city: 'Lagos',
    state: 'Lagos',
    tagline: 'Gated, green and family-first.',
    summary:
      'A planned, largely gated estate community known for safety, order and space. Popular with families who prioritise security and a quieter pace.',
    tags: ['gated', 'quiet', 'family friendly', 'safe'],
    rent: { min: 2_400_000, max: 4_500_000 },
    rentTrendPct: 5.9,
    coord: { x: 60, y: 28 },
    nightlife: 48,
    scores: {
      safety: 90, electricity: 76, flood: 70, internet: 84, traffic: 58,
      transport: 70, water: 80, drainage: 76, noise: 82, walkability: 66,
      healthcare: 80, schools: 84, supermarkets: 76, markets: 58, parks: 70, future: 76,
    },
    trends: { safety: 'up', internet: 'up' },
    essentials: [
      { type: 'school', name: 'Grange School (nearby)', distanceKm: 3.2 },
      { type: 'hospital', name: 'Cedarcrest Hospitals', distanceKm: 2.4 },
      { type: 'supermarket', name: 'Ebeano, Magodo', distanceKm: 1.0 },
      { type: 'transport', name: 'Ojodu-Berger BRT', distanceKm: 2.7 },
      { type: 'park', name: 'CBD Green, Magodo', distanceKm: 1.5 },
      { type: 'mall', name: 'Ikeja City Mall', distanceKm: 5.8 },
    ],
    predictions: [
      {
        title: 'Security stays a strength',
        body: 'Estate-led security investment is expected to keep safety ratings among the highest in the area.',
        tone: 'safe',
        horizon: 'Ongoing',
      },
    ],
  },
  {
    id: 'ajah',
    name: 'Ajah',
    city: 'Lagos',
    state: 'Lagos',
    tagline: 'Affordable space on the frontier — bring patience.',
    summary:
      'A rapidly developing corridor with the most space for your money. Real growth potential, but infrastructure — power, drainage and roads — is still catching up.',
    tags: ['affordable', 'developing', 'space', 'frontier'],
    rent: { min: 900_000, max: 2_000_000 },
    rentTrendPct: 9.6,
    coord: { x: 92, y: 70 },
    nightlife: 54,
    scores: {
      safety: 62, electricity: 48, flood: 40, internet: 66, traffic: 40,
      transport: 54, water: 52, drainage: 42, noise: 58, walkability: 48,
      healthcare: 58, schools: 60, supermarkets: 58, markets: 72, parks: 50, future: 90,
    },
    trends: { future: 'up', internet: 'up', flood: 'down', electricity: 'up' },
    essentials: [
      { type: 'market', name: 'Ajah Market', distanceKm: 0.8 },
      { type: 'hospital', name: 'Divine Grace Hospital', distanceKm: 2.9 },
      { type: 'school', name: 'Corona Secondary School, Agbara (far)', distanceKm: 6.5 },
      { type: 'supermarket', name: 'Novare Mall (Shoprite), Sangotedo', distanceKm: 3.4 },
      { type: 'transport', name: 'Ajah Bus Terminal', distanceKm: 0.6 },
      { type: 'mall', name: 'Novare Mall, Sangotedo', distanceKm: 3.4 },
    ],
    predictions: [
      {
        title: 'Fastest-improving corridor',
        body: 'Heavy construction and the Lekki–Epe expressway upgrade position Ajah for strong infrastructure gains and property appreciation.',
        tone: 'safe',
        horizon: '2–3 years',
      },
      {
        title: 'Flooding still a risk',
        body: 'Until drainage works complete, low-lying streets remain exposed to flooding during heavy rains.',
        tone: 'high',
        horizon: 'Next rainy season',
      },
    ],
  },
];

/** Approximate real-world coordinates (Lagos) for the interactive map. */
const LATLNG: Record<string, [number, number]> = {
  ikoyi: [6.4526, 3.4326],
  'lekki-phase-1': [6.4433, 3.4719],
  yaba: [6.5095, 3.3711],
  'ikeja-gra': [6.5772, 3.3567],
  maryland: [6.5686, 3.367],
  surulere: [6.4989, 3.35],
  gbagada: [6.5556, 3.3881],
  magodo: [6.6167, 3.3719],
  ajah: [6.4698, 3.5852],
};

const OVERALL_WEIGHTS: Record<MetricKey, number> = {
  safety: 0.12, electricity: 0.11, flood: 0.09, internet: 0.08, traffic: 0.07,
  transport: 0.08, water: 0.06, drainage: 0.05, noise: 0.04, walkability: 0.05,
  healthcare: 0.07, schools: 0.06, supermarkets: 0.03, markets: 0.02, parks: 0.03,
  future: 0.04,
};

function weightedOverall(scores: Record<MetricKey, number>): number {
  let total = 0;
  for (const key of Object.keys(OVERALL_WEIGHTS) as MetricKey[]) {
    total += scores[key] * OVERALL_WEIGHTS[key];
  }
  return Math.round(total);
}

const mean = (...vals: number[]) =>
  Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);

function dailyLivingFor(s: Record<MetricKey, number>, nightlife: number): DailyLiving[] {
  return [
    { key: 'convenience', label: 'Convenience', score: mean(s.supermarkets, s.markets, s.walkability) },
    { key: 'accessibility', label: 'Accessibility', score: mean(s.transport, s.traffic, s.walkability) },
    { key: 'safety', label: 'Safety', score: s.safety },
    { key: 'connectivity', label: 'Connectivity', score: mean(s.internet, s.transport) },
    { key: 'family', label: 'Family life', score: mean(s.schools, s.parks, s.safety, s.healthcare) },
    { key: 'nightlife', label: 'Nightlife', score: nightlife },
    { key: 'health', label: 'Health', score: mean(s.healthcare, s.parks, s.water) },
    { key: 'environment', label: 'Environment', score: mean(s.flood, s.drainage, s.noise, s.parks) },
  ];
}

export const neighbourhoods: Neighbourhood[] = RAW.map((raw): Neighbourhood => {
  const dailyLiving = dailyLivingFor(raw.scores, raw.nightlife);
  return {
    id: raw.id,
    name: raw.name,
    city: raw.city,
    state: raw.state,
    tagline: raw.tagline,
    summary: raw.summary,
    overallScore: weightedOverall(raw.scores),
    happiness: mean(...dailyLiving.map((d) => d.score)),
    rent: raw.rent,
    rentTrendPct: raw.rentTrendPct,
    coord: raw.coord,
    latlng: LATLNG[raw.id] ?? [6.5244, 3.3792],
    metrics: buildMetrics(raw.id, raw.scores, raw.trends),
    dailyLiving,
    essentials: raw.essentials,
    predictions: raw.predictions,
    tags: raw.tags,
  };
}).sort((a, b) => b.overallScore - a.overallScore);

export function getNeighbourhood(id: string): Neighbourhood | undefined {
  return neighbourhoods.find((n) => n.id === id);
}

export function metricScore(n: Neighbourhood, key: MetricKey): number {
  return n.metrics.find((m) => m.key === key)?.score ?? 0;
}
