import {
  Bell,
  Compass,
  GitCompareArrows,
  SlidersHorizontal,
  type LucideIcon,
} from 'lucide-react';

export type NavItem = {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
};

export const NAV: NavItem[] = [
  { to: '/', label: 'Explore Map', icon: Compass, end: true },
  { to: '/recommendations', label: 'Lifestyle Match', icon: SlidersHorizontal },
  { to: '/compare', label: 'Compare Areas', icon: GitCompareArrows },
  { to: '/saved', label: 'Saved & Alerts', icon: Bell },
];
