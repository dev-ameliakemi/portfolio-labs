import type { Alert } from './types';

/** Recent AI-detected changes, shown on the dashboard and for saved areas. */
export const alerts: Alert[] = [
  {
    id: 'a1',
    areaId: 'lekki-phase-1',
    areaName: 'Lekki Phase 1',
    title: 'Flood watch raised',
    detail: 'Heavy rainfall forecast this week; low-lying streets near the Admiralty axis may flood.',
    tone: 'high',
    time: '2h ago',
  },
  {
    id: 'a2',
    areaId: 'yaba',
    areaName: 'Yaba',
    title: 'New BRT frequency',
    detail: 'Increased BRT service on the Yaba corridor is improving peak-hour wait times.',
    tone: 'safe',
    time: 'Yesterday',
  },
  {
    id: 'a3',
    areaId: 'ajah',
    areaName: 'Ajah',
    title: 'Road works underway',
    detail: 'Lekki–Epe expressway upgrade may cause temporary detours around Sangotedo.',
    tone: 'moderate',
    time: '2 days ago',
  },
  {
    id: 'a4',
    areaId: 'ikoyi',
    areaName: 'Ikoyi',
    title: 'Rent increase detected',
    detail: 'Average 2-bed asking rent rose ~4% this quarter as supply tightened.',
    tone: 'moderate',
    time: '3 days ago',
  },
  {
    id: 'a5',
    areaId: 'gbagada',
    areaName: 'Gbagada',
    title: 'New supermarket opened',
    detail: 'A new Prince Ebeano branch has improved everyday convenience nearby.',
    tone: 'safe',
    time: '4 days ago',
  },
];
