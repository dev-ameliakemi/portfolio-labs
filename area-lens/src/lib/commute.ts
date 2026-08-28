import type { Neighbourhood } from '../data/types';
import { metricScore } from '../data/neighbourhoods';

export type Destination = { id: string; name: string; coord: { x: number; y: number } };

/** Common Lagos work destinations. */
export const DESTINATIONS: Destination[] = [
  { id: 'vi', name: 'Victoria Island', coord: { x: 70, y: 62 } },
  { id: 'ikeja', name: 'Ikeja', coord: { x: 34, y: 27 } },
  { id: 'yaba', name: 'Yaba', coord: { x: 45, y: 47 } },
  { id: 'lekki', name: 'Lekki Phase 1', coord: { x: 78, y: 66 } },
  { id: 'ikoyi', name: 'Ikoyi', coord: { x: 63, y: 60 } },
];

const KM_PER_UNIT = 0.42;

export type CommuteMode = {
  id: 'drive' | 'brt' | 'ride' | 'cycle' | 'walk';
  label: string;
  icon: string;
  minutes: number;
  detail: string;
};

export type CommuteResult = {
  distanceKm: number;
  modes: CommuteMode[];
  best: CommuteMode;
};

function distanceKm(a: { x: number; y: number }, b: { x: number; y: number }): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.sqrt(dx * dx + dy * dy) * KM_PER_UNIT;
}

const minutes = (dist: number, speedKmh: number) => Math.max(2, Math.round((dist / speedKmh) * 60));

export function computeCommute(n: Neighbourhood, dest: Destination): CommuteResult {
  const dist = distanceKm(n.coord, dest.coord);
  const traffic = metricScore(n, 'traffic'); // higher = lighter
  const transport = metricScore(n, 'transport');

  const driveOffPeak = minutes(dist, 34);
  const driveRush = minutes(dist, 12 + (traffic / 100) * 18);
  const brtSpeed = 20 + (transport / 100) * 8;
  const rideMinutes = minutes(dist, 16 + (traffic / 100) * 14);
  const rideCost = Math.round((700 + dist * 230) / 50) * 50;

  const modes: CommuteMode[] = [
    {
      id: 'drive',
      label: 'Driving',
      icon: 'CarFront',
      minutes: driveRush,
      detail: `${driveOffPeak}–${driveRush} min · off-peak to rush`,
    },
    {
      id: 'brt',
      label: 'BRT',
      icon: 'BusFront',
      minutes: transport >= 45 ? minutes(dist, brtSpeed) : minutes(dist, 14),
      detail: transport >= 45 ? 'Reliable in peak hours' : 'Limited service nearby',
    },
    {
      id: 'ride',
      label: 'Ride-hailing',
      icon: 'Car',
      minutes: rideMinutes,
      detail: `≈ ₦${rideCost.toLocaleString('en-NG')} per trip`,
    },
    {
      id: 'cycle',
      label: 'Cycling',
      icon: 'Bike',
      minutes: minutes(dist, 15),
      detail: `${dist.toFixed(1)} km route`,
    },
    {
      id: 'walk',
      label: 'Walking',
      icon: 'Footprints',
      minutes: minutes(dist, 4.8),
      detail: dist < 3 ? 'Walkable' : 'Long on foot',
    },
  ];

  const commuteBest = [modes[0], modes[1], modes[2]].reduce((a, b) =>
    b.minutes < a.minutes ? b : a,
  );

  return { distanceKm: dist, modes, best: commuteBest };
}
